const User = require('../models/User');

exports.createUser = async (req, res) => {
  try {
    const { name, balance } = req.body;
    if (!name || balance == null)
      return res.status(400).json({ error: 'Name and balance are required.' });

    const user = new User({ name, balance });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.transferMoney = async (req, res) => {
  try {
    const { fromId, toId, amount } = req.body;

    if (!fromId || !toId || !amount || amount <= 0)
      return res.status(400).json({ error: 'Invalid input data.' });

    const sender = await User.findById(fromId);
    const receiver = await User.findById(toId);

    if (!sender) return res.status(404).json({ error: 'Sender not found.' });
    if (!receiver) return res.status(404).json({ error: 'Receiver not found.' });

    if (sender.balance < amount)
      return res.status(400).json({ error: 'Insufficient balance.' });

    sender.balance -= amount;
    receiver.balance += amount;

    await sender.save();
    await receiver.save();

    res.status(200).json({
      message: '✅ Transfer successful',
      from: sender.name,
      to: receiver.name,
      amount,
      senderBalance: sender.balance,
      receiverBalance: receiver.balance,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
