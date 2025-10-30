
import SignupCustomer from "../models/registerModel.js"


 const registerCustomer = async (req, res) => {

       const { username, email, password, role} = req.body;
    try {      
        const newAdmin = new SignupCustomer({
       name: username,
        email: email,
        password: password,
        role: role 
    });
    await newAdmin.save();
 return res.status(201).json({ message: 'successfully registered' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}




 const loginCustomer = async (req, res) => {
const { email, password } = req.body;

        try {
            // Check if user exists
            const user = await SignupCustomer.findOne({ email });
            if (!user) {
                return res.status(400).json({ msg: 'Invalid Credentials' });
            }

            // Check password
            // const isMatch = await .matchPassword(password);
            // if (!isMatch) {
            //     return res.status(400).json({ msg: 'Invalid Credentials' });
            // }

            // Generate JWT
            const payload = {
                user: {
                    id: user.id,
                },
            };

            jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: '1h' }, // Token expires in 1 hour
                (err, token) => {
                    if (err) throw err;
                    res.json({ token });
                }
            );
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server Error');
        }
 }
 export default (loginCustomer, registerCustomer);



    
 