module.exports = (sequelize, Sequelize) => {
	const Todo = sequelize.define('items', {
		title: {
			type: Sequelize.STRING,
		},
		description: {
			type: Sequelize.STRING,
		},
		amount: {
			type: Sequelize.NUMBER,
		},
		dueDate: {
			type: Sequelize.DATE,
		},
		tag: {
			type: Sequelize.STRING,
		},
	});
	return Todo;
};
