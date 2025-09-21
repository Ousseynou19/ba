# Products
@app.route('/api/products', methods=['GET'])
def get_products():
    products = Product.query.all()
    return jsonify([product.to_dict() for product in products])

@app.route('/api/products', methods=['POST'])
@admin_required
def create_product():
    data = request.get_json()
    import json
    
    # Find category by name
    category_name = data['category']
    category = Category.query.filter_by(name=category_name).first()
    if not category:
        return jsonify({'error': 'Category not found'}), 400
    
    product = Product(
        name=data['name'],
        category_id=category.id,
        price=data['price'],
        original_price=data.get('originalPrice'),
        description=data['description'],
        features=json.dumps(data.get('features', [])),
        image=data['image'],
        in_stock=data.get('inStock', True),
        is_new=data.get('isNew', False),
        is_popular=data.get('isPopular', False),
        rating=data.get('rating', 4.5),
        reviews=data.get('reviews', 0)
    )
    
    db.session.add(product)
    db.session.commit()
    
    return jsonify(product.to_dict()), 201

@app.route('/api/products/<int:product_id>', methods=['PUT'])
@admin_required
def update_product(product_id):
    product = Product.query.get_or_404(product_id)
    data = request.get_json()
    import json
    
    # Find category by name
    category_name = data['category']
    category = Category.query.filter_by(name=category_name).first()
    if not category:
        return jsonify({'error': 'Category not found'}), 400
    
    product.name = data['name']
    product.category_id = category.id
    product.price = data['price']
    product.original_price = data.get('originalPrice')
    product.description = data['description']
    product.features = json.dumps(data.get('features', []))
    product.image = data['image']
    product.in_stock = data.get('inStock', True)
    product.is_new = data.get('isNew', False)
    product.is_popular = data.get('isPopular', False)
    product.rating = data.get('rating', 4.5)
    product.reviews = data.get('reviews', 0)
    
    db.session.commit()
    
    return jsonify(product.to_dict())

@app.route('/api/products/<int:product_id>', methods=['DELETE'])
@admin_required
def delete_product(product_id):
    product = Product.query.get_or_404(product_id)
    db.session.delete(product)
    db.session.commit()
    
    return '', 204
