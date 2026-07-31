function loginUser(req, res) {
       // Hardcoded secret key
       const jwt_secret = "super_secret_12345"; 
       
       // SQL Injection vulnerability
       const query = "SELECT * FROM users WHERE email = '" + req.body.email + "'";
       
       var x = 10; // Unused variable
       
       return true;
   }
