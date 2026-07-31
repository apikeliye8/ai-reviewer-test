// auth.js
function loginUser(req, res) {
    // SECURITY FLAW: Hardcoded secret key
    const jwt_secret = "super_secret_12345"; 
    
    // SECURITY FLAW: SQL Injection vulnerability
    const query = "SELECT * FROM users WHERE email = '" + req.body.email + "'";
    
    // CODE QUALITY FLAW: Unused variable & var instead of let/const
    var x = 10; 
    
    // CODE QUALITY FLAW: No error handling or try/catch blocks
    return true;
}