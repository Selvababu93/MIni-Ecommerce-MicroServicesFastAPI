import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from redis_om import get_redis_connection, HashModel
from dotenv import load_dotenv
load_dotenv()

app = FastAPI()

REDIS_DB_URL=os.getenv("REDIS_DB_URL")
REDIS_DB_PORT=os.getenv("REDIS_DB_PORT")
REDIS_DB_PASSWORD=os.getenv("REDIS_DB_PASSWORD")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

redis = get_redis_connection(
    host=REDIS_DB_URL,
    port=REDIS_DB_PORT,
    password=REDIS_DB_PASSWORD
)

class Product(HashModel):
    name: str
    price: float
    quantity: int

    class Meta:
        database = redis


@app.get("/")
def root():
    return "Hello Wealth!"

@app.get("/products")
async def get_all():
    return [format(pk) for pk in Product.all_pks()]

def format(pk: str):
    product = Product.get(pk)

    return{
        'id' : product.pk,
        'name' : product.name,
        'price' : product.price,
        'quantity' : product.quantity
    }

@app.post("/products")
async def create(product: Product):
    return product.save()

@app.get("/products/{product_id}")
def get_product_by_id(product_id: str):
    product = Product.get(product_id)
    if not product:
        return {"error" : "Product not found"}
    return Product.get(product_id)

@app.delete("/products/{product_id}")
def delete_product_by_id(product_id: str):
    
    return Product.delete(product_id)