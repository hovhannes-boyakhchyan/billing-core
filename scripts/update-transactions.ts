const mongoose = require('mongoose');
const { Schema } = require('mongoose');

function makeNewConnection(uri) {
  const db = mongoose.createConnection(uri);

  db.on('error', function (error) {
    console.log(`MongoDB :: connection ${this.name} ${JSON.stringify(error)}`);
    db.close().catch(() =>
      console.log(`MongoDB :: failed to close connection ${this.name}`),
    );
  });

  db.on('connected', function () {
    console.log(`MongoDB :: connected ${this.name}`);
  });

  db.on('disconnected', function () {
    console.log(`MongoDB :: disconnected ${this.name}`);
  });

  return db;
}

const transactionSchema = new Schema(
  {
    transaction: {
      provider: { type: String },
      orderUuid: { type: String },
    },
  },
  {
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
    collection: 'transaction',
    timestamps: true,
  },
);

const orderSchema = new Schema(
  {
    order: {
      provider: { type: String },
      uuid: { type: String },
    },
  },
  {
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
    collection: 'order',
    timestamps: true,
  },
);

const billingCoreConnection = makeNewConnection('');
const omsCoreConnection = makeNewConnection('');

const transactionModel = billingCoreConnection.model(
  'transaction',
  transactionSchema,
);
const orderModel = omsCoreConnection.model('order', orderSchema);

async function updateTransaction() {
  try {
    const bulkUpdateData = [];
    const transactions = await transactionModel
      .find(
        {
          'transaction.provider': null,
          'transaction.orderUuid': { $nin: [null, ''] },
        },
        { 'transaction.orderUuid': 1 },
      )
      .lean();

    const orderUuids = transactions.map(transaction => transaction.transaction.orderUuid);

    const orders = await orderModel.find(
      { 'order.uuid': { $in: orderUuids } },
      { 'order.provider': 1, 'order.uuid': 1 },
    );

    transactions.forEach(transaction => {
      const orderUuid = transaction.transaction.orderUuid;
      const orderData = orders.find(orderData => orderData.order.uuid === orderUuid);

      if (orderData) {
        bulkUpdateData.push({
          updateOne: {
            filter: { _id: transaction._id },
            update: { 'transaction.provider': orderData.order.provider },
          },
        });
      }
    });

    // console.log('--------bulkUpdateData--------', JSON.stringify(bulkUpdateData));
    await transactionModel.bulkWrite(bulkUpdateData);

    console.log('-----------FINISH------------');
  } catch (error) {
    console.log('---------error-------', error);
  }
}

setTimeout(() => {
  updateTransaction();
}, 1000);
