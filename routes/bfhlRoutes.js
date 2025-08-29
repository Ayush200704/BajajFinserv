const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

const formatDateForUserId = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}${month}${year}`;
};

router.post('/', protect, (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: 'Invalid input: data must be an array',
            });
        }

        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sumOfNumbers = 0;
        let concatStringForReverse = ''; 

        data.forEach((item) => {
            if (typeof item === 'string') {
                if (/^-?\d+$/.test(item)) {
                    const num = parseInt(item);
                    sumOfNumbers += num;
                    if (num % 2 === 0) {
                        evenNumbers.push(item);
                    } else {
                        oddNumbers.push(item);
                    }
                }
                else if (/^[a-zA-Z]+$/.test(item)) {
                    alphabets.push(item.toUpperCase()); 
                    concatStringForReverse += item; 
                }
                else if (/[^a-zA-Z0-9]/.test(item)) {
                    specialCharacters.push(item);
                }
            }
        });

        let finalConcatString = '';
        const reversedConcat = concatStringForReverse.split('').reverse().join('');
        for (let i = 0; i < reversedConcat.length; i++) {
            if (i % 2 === 0) {
                finalConcatString += reversedConcat[i].toUpperCase();
            } else {
                finalConcatString += reversedConcat[i].toLowerCase();
            }
        }


        const dob = new Date(req.user.dateOfBirth); 
        const userId = `${req.user.fullName.toLowerCase().replace(/\s/g, '_')}_${formatDateForUserId(dob)}`;

        res.status(200).json({
            is_success: true,
            user_id: userId,
            email: req.user.email,
            roll_number: req.user.rollNumber,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets, 
            special_characters: specialCharacters,
            sum: String(sumOfNumbers),
            concat_string: finalConcatString,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            is_success: false,
            message: 'Server error',
        });
    }
});

module.exports = router;