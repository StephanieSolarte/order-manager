let inventory = [
    {
        sku: "SKU-001",
        name: "Eco Bottle",
        price: 19.99,
        stock: 42
    },
    {
        sku: "SKU-002",
        name: "Metal Straw",
        price: 5.99,
        stock: 87
    },
    {
        sku: "SKU-003",
        name: "Bottle Cleaner",
        price: 9.99,
        stock: 34
    },
    {
        sku: "SKU-004",
        name: "Bottle Holder",
        price: 12.99,
        stock: 13
    }
];

inventory.forEach((item) => {
    console.log(
        `${item.sku} | ${item.name} | $${item.price} | Stock: ${item.stock}`)
});

inventory.push(
    {
        sku: "SKU-005",
        name: "Plastic Bottle",
        price: 3.99,
        stock: 6
    }
);

console.log(inventory.pop());

inventory[3].price = 14.99;

inventory[2].stock = 74;

inventory.forEach((item) => {
    console.log(
        `${item.sku} | ${item.name} | $${item.price} | Stock: ${item.stock}`)
});

let orders = [
    {
        orderId: "ORD-001",
        items: [
            {
                sku: "SKU-002",
                qty: 3
            },
            {
                sku: "SKU-004",
                qty: 6
            }
        ]
    },
    {
        orderId: "ORD-002",
        items: [
            {
                sku: "SKU-003",
                qty: 6
            },
            {
                sku: "SKU-004",
                qty: 20
            }
        ]
    }
];

function processOrder(order){
    let cost = 0;
    let stockStatus = [];
    let failed = false; 
    let insufficientName;
    order.items.forEach((orderItem) => {
        inventory.forEach((item) => {
        if(orderItem.sku === item.sku) {
            if(orderItem.qty <= item.stock) {
                stockStatus.push(item.stock - orderItem.qty);
                cost += (orderItem.qty * item.price);
            }
            else {
                failed = true;
                insufficientName = item.name
            };
            };
        });
    });
    
    let i = 0;
    inventory.forEach((item) => {
        order.items.forEach((orderItem) => {
            if(orderItem.sku === item.sku) {
                if(typeof stockStatus[i] != 'undefined')
                    item.stock = stockStatus[i];
                i++;
            }
            
        });
    });

    if(failed) {
        return `Order failed: Not enough ${insufficientName} to satisfy ${order.orderId}`;
    } else {
        return cost;
    }
};

orders.forEach((order) => {
    console.log(
        processOrder(order)
    );
});

inventory.forEach((item) => {
    console.log(
        `${item.sku} | ${item.name} | $${item.price} | Stock: ${item.stock}`)
});

console.log( `Total Inventory Value: $${
    inventory.reduce((totalSum, item) => {
    return totalSum + (item.stock * item.price);
    }, 0)}`
);

console.log("List of items less than $10: ");
inventory.filter((item) => item.price < 10).forEach((item2) => {
        console.log(item2.name)
    });

inventory.map((item) => {
    return `${item.sku} - $${item.price}`}).forEach((item2) => {
    console.log(item2);
});
