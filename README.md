# Task 4 - Redis Caching

## Objective

Implement Redis caching to optimize API performance and reduce response time for frequently accessed data.

## Technologies Used

* Node.js
* Express.js
* Redis
* Thunder Client

## Features

* Fetch products from server on first request
* Store product data in Redis cache
* Retrieve data from Redis cache on subsequent requests
* Cache invalidation when new products are added
* Cache expiration using Redis TTL

## API Endpoints

### GET /products

Returns all products.

#### First Request

Data is fetched from the server and stored in Redis.

#### Subsequent Requests

Data is served directly from Redis cache.

### POST /products

Adds a new product and clears the cache.

Example Request:

```json
{
  "name": "Tablet",
  "price": 30000
}
```

## Redis Implementation

```js
await redisClient.setEx("products", 60, JSON.stringify(products));
```

* Cache key: products
* TTL: 60 seconds

## Performance Improvement

Without Cache:

* Data fetched from server
* Simulated delay of 1 second

With Cache:

* Data served instantly from Redis

## Output

* First GET request → Server Data
* Second GET request → Redis Cache
* POST request → Cache cleared and updated

## Author

Isha Trivedi
