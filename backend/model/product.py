
class Product(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'), nullable=False)
    price = db.Column(db.Integer, nullable=False)  # Price in XOF
    original_price = db.Column(db.Integer)
    description = db.Column(db.Text)
    features = db.Column(db.Text)  # JSON string of features array
    image = db.Column(db.String(500))
    in_stock = db.Column(db.Boolean, default=True)
    is_new = db.Column(db.Boolean, default=False)
    is_popular = db.Column(db.Boolean, default=False)
    rating = db.Column(db.Float, default=4.5)
    reviews = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        import json
        features_list = []
        if self.features:
            try:
                features_list = json.loads(self.features)
            except:
                features_list = self.features.split(',') if self.features else []
        
        return {
            'id': str(self.id),
            'name': self.name,
            'category': self.category_ref.name.lower().replace(' ', '').replace('&', '').replace('é', 'e') if self.category_ref else '',
            'price': self.price,
            'originalPrice': self.original_price,
            'description': self.description,
            'features': features_list,
            'image': self.image,
            'inStock': self.in_stock,
            'isNew': self.is_new,
            'isPopular': self.is_popular,
            'rating': self.rating,
            'reviews': self.reviews,
            'createdAt': self.created_at.strftime('%Y-%m-%d')
        }