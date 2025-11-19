import Expense from '../schema/expense.schema.js';

class ExpenseController {
    async create(req, res) {
        try {
            const newUser = await Expense.create(req.body);
            return res.status(201).json({
                statusCode: 201,
                message: 'success',
                data: newUser
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async findAll(_req, res) {
        try {
            const amount = await Expense.find();
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: amount
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async findOne(req, res) {
        try {
            const amount = await Expense.findById(req.params.id);
            if (!amount) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: amount
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async update(req, res) {
        try {
            const amount = await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!amount) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: amount
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }

    async remove(req, res) {
        try {
            const amount = await Expense.findByIdAndDelete(req.params.id);
            if (!amount) {
                return res.status(404).json({
                    message: 'not found'
                });
            }
            return res.status(200).json({
                statusCode: 200,
                message: 'success',
                data: {}
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({
                message: error.message || 'Internal server error'
            });
        }
    }
}

export default new ExpenseController();
