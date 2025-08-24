from main import redis, Product
import time

key = "order_completed"
group = "inventory-group"
consumer_name = "inventory-consumer-1"

try:
    redis.xgroup_create(key, group)
except Exception:
    print("Group already exists!")

while True:
    try:
        results = redis.xreadgroup(group, key, {key: ">"}, None)

        if results != []:
            for result in results:
                obj = result[1][0][1]
                try:
                    product = Product.get(obj["product_id"])
                    print(f"Updating inventory for {product.pk}")
                    product.quantity -= int(obj["quantity"])
                    product.save()
                except:
                    print(f"Product {obj['product_id']} not found → refunding order")
                    redis.xadd("refund_order", obj, "*")
    except Exception as e:
        print(f"[Inventory Consumer Error] {type(e).__name__}: {e}")

    time.sleep(1)
