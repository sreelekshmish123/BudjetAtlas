const User = require('../Models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req,res) => {
    const {username,password,name,email} = req.body;
   


    try {
        // Check if username or email already exists
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            username,
            password: hashedPassword,
            name,  
            email
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }


};



exports.login = async (req,res) => {
    const {username,password} = req.body;

    try{  


    const user = await User.findOne({username});
    if (!user) return res.status(401).json({error: 'User not found. Please register first.'});

    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch) return res.status(401).json({error: 'Invalid password. Please try again.'});
    

    


    const token = jwt.sign({ userId: user._id},
        process.env.JWT_SECRET, { expiresIn: '1h'}
    );
    res.json({ token, message:'Login successful', 
        user: {   
                username: user.username,
                name: user.name,
                email: user.email
            }    
    });


} catch (err) {     
    res.status(500).json({ error: err.message });

}  

};