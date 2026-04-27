## REDIS ( Pub-subs & Messaging queues)
1. Queues
2. Pub Subs
3. Redis

we’re learning how we would build a system like leetcode


## 1. Queues

![alt text](public/image.png)

When a user submits code, the browser sends data (userId, problemId, code) to the primary backend. The backend validates the request, creates a submission entry in the database, and pushes the job into a queue.

A queue is used to handle high traffic, prevent backend overload, enable retries, and decouple request handling from execution. Without a queue, the backend could become blocked or crash under heavy load.

Workers consume jobs from the queue, execute the code in a sandboxed environment, and generate results such as status and runtime.

The worker then publishes the result to a Pub/Sub system. Pub/Sub is used to decouple workers from the delivery layer and allow multiple WebSocket servers to receive the result without the worker needing to know where the user is connected.

The WebSocket server subscribes to Pub/Sub events. When it receives a result, it looks up the user’s active connection using a map (userId → socket) and sends the result to the correct user in real time.

If the user is offline, the result is stored in the database and can be fetched later.

![alt text](<public/image copy.png>)


![alt text](<public/image copy 2.png>)







