from main import redis, Order
import time

key = "refund_order"
group = "payment-group"
consumer_name = "payment-consumer-1"

try:
    redis.xgroup_create(key, group)
except Exception:
    print("Group already exists!")

while True:
    try:
        results = redis.xreadgroup(group, key, {key: '>'}, None)

        if results != []:
            print(results)
            for result in results:
                obj = result[1][0][1]
                order = Order.get(obj['pk'])
                if order:
                    print(f"Refunding order {order.pk}")
                    order.status = 'refunded'
                    order.save()
    except Exception as e:
        print(f"[Payment Consumer Error] {e}")

    time.sleep(1)
