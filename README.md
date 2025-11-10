Express js app

Three ways users can get data:
 1. using api endpoint: eg /api, /api/endpoint-name
 2. Using path parameter: eg /api/industry/ai
 3. Using query parameter: eg /api?has_mv=true&is_seeking_fund=true

 npm init - to create a package.json file.
 npm install express - to install express app in your folder

## The request/response cycle
Client sends request to the server using HTTP as it's means of communication. The content of the request in the request package consist of Methods such as get, post, put, patch, Request path, Data: query string/path params.

Upon reaching the server, the server HANDLE's the request. That involves filtering the data, throwing an error and generating a response.

The server sends the response containing Resources(Json), content-type(application/json), status code:200, 404 etc, status message: ok, and many more. 

## Sending a Response
you'll need your data to be in formm of an object to send `this object will be coming from your form data perhaps`.
const celebrity = {
    type: "action hero",
    name: "JSON Statum"
}

### How to send data
We can't just send raw json data in compliance with the HTTP protocol: All data transfer between the client and the server must be in the form of strings. 
to send data we must use `res.json` to and pass in our object eg `res.json(celebrity)`
res.json(name_of_object) - Sends our data to the server as JSON over HTTP in compliance with the HTTP protocol.

## Query parameters
    /api?course=express&bad_jokes=true
Query parameters are available in key-value pairs: JavaScript object 
these query parameters can be grabbed and stored in a key-value pair - an object.
To server some data as soon as we hit the api endpoint on our browser, the request object
#### Some request body
- req.body access data from the request body
- req.params -
- req.method - HTTP methods (e.g., GET, POST).
- req.ip - client's IP address
- req.query - for query parameters

### Filtering by query parameter
Users should be able to use query parameter to control the data we serve them.
1. identify how you want the user to fileter data by. eg by country, industry, continents, etc..
2. destructure the endpoint you want to use from the req.query
eg: const {name1, name2, name3 } = req.query
3. Check if the endpoint is true and 
filter the data to check which corresponds to the 