- **Introduction**
    
    Node is an open-source tool that let you run javascript code outside the browser allowing server-side development. It is non-blocking, event-driven architecture that makes it highly efficient for I/O intensive worlkoads.
    
    Node.js files contain code that runs on the server.
    
    //__dirname: path to current directory
    
    //__filename: path to current directory
    
    //  require: function to use modules
    
    // module: information about the current module object
    
    // process: information about the env where the program is being executed.
    
    `path: path.join() path.basename() path.resolve()`
    
    **Express.js** is a lightweight framework built on top of Node.js.
    
    Node.js alone can create servers, but Express:
    
    - makes routing easier
    - simplifies requests/responses
    - reduces boilerplate code
    - speeds up backend development
    
    ```jsx
    Node.js = engine
    Express = tools that make building easier
    ```
    
    ### Initialize Node.js Project :
    
    => npm init -y
  
    
    Creates:
    
    package.json
    
    This file stores:
    
    - project name
    - dependencies
    - scripts
    - project metadata
    
    `npm`= Node Package Manager
    
    Used to:
    
    - install packages
    - manage dependencies
    - run scripts
    
    Here:
    
    - `express` is a module/package
    - `require()` imports it
    
    ## Server
    
    A program that listens for requests and sends responses.
    
    Example:
    
    - Browser requests a page
    - Server responds with data
    
    ## Route
    
    A URL endpoint.
    
    Example:
    
    `app.get("/")`
    
    Route for homepage.
    
    ## Request & Response
    
    `(req, res)`
    
    - `req` → incoming request
    - `res` → outgoing response
      
- Coding in Node
    
    lodash methods:
