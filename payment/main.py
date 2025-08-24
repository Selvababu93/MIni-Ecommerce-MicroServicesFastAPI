import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.background import BackgroundTasks
from redis_om import get_redis_connection, HashModel
from starlette.requests import Request
import requests, time
from dotenv import load_dotenv
load_dotenv()

app = FastAPI()

REDIS_DB_URL=os.getenv("REDIS_DB_URL")
REDIS_DB_PORT=os.getenv("REDIS_DB_PORT")
REDIS_DB_PASSWORD=os.getenv("REDIS_DB_PASSWORD")

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

redis = get_redis_connection(
    host=REDIS_DB_URL,
    port=int(REDIS_DB_PORT),
    password=REDIS_DB_PASSWORD,
    decode_responses=True
)

class Order(HashModel):
    product_id: str
    price: float
    fee: float
    total: float
    quantity: int
    status: str     #pending, completed, refunded

    class Meta:
        database = redis

@app.get("/orders/{order_id}")
async def get_order_status(order_id: str):
    return Order.get(order_id)

@app.post("/orders")
async def create(request: Request,background_tasks: BackgroundTasks): # id, quantity will come from this request
    body = await request.json()
    req = requests.get('http://localhost:8000/products/%s' % body['id'])
    product = req.json()

    order = Order(
        product_id = body['id'],
        price = product['price'],
        fee = 0.2 * product['price'],
        total = 1.2 * product['price'],
        quantity=body['quantity'],
        status='pending'
    )
    order.save()
    background_tasks.add_task(order_completed, order)

    return order

def order_completed(order: Order):
    time.sleep(15)
    order.status = 'completed'
    order.save()
    """ creating stream event here after status change"""
    redis.xadd('order_completed', order.dict(), '*')