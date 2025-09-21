from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import JWTManager, jwt_required, create_access_token, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import re
import os

app = Flask(__name__)
CORS(app)

# JWT Configuration
app.config['JWT_SECRET_KEY'] = 'your-secret-key-change-in-production'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = False  # Tokens don't expire for demo
jwt = JWTManager(app)

# Database configuration
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{os.path.join(basedir, "bcs.db")}'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default='user')  # 'admin' or 'user'
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'role': self.role,
            'isActive': self.is_active,
            'createdAt': self.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }

class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    icon = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    products = db.relationship('Product', backref='category_ref', lazy=True)
    
    def to_dict(self):
        return {
            'id': str(self.id),
            'name': self.name,
            'description': self.description,
            'icon': self.icon,
            'createdAt': self.created_at.strftime('%Y-%m-%d')
        }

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

class Service(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    features = db.Column(db.Text)  # JSON string of features array
    icon = db.Column(db.String(50))
    color = db.Column(db.String(100))  # CSS gradient class
    category = db.Column(db.String(50))
    is_active = db.Column(db.Boolean, default=True)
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
            'title': self.title,
            'description': self.description,
            'features': features_list,
            'icon': self.icon,
            'color': self.color,
            'category': self.category,
            'isActive': self.is_active,
            'createdAt': self.created_at.strftime('%Y-%m-%d')
        }

# API Routes

# Authentication Routes
@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    # Validation
    if not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Username, email, and password are required'}), 400
    
    # Email validation
    email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    if not re.match(email_pattern, data['email']):
        return jsonify({'error': 'Invalid email format'}), 400
    
    # Password validation
    if len(data['password']) < 6:
        return jsonify({'error': 'Password must be at least 6 characters long'}), 400
    
    # Check if user already exists
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'Username already exists'}), 400
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 400
    
    # Create new user
    user = User(
        username=data['username'],
        email=data['email'],
        role=data.get('role', 'user')
    )
    user.set_password(data['password'])
    
    db.session.add(user)
    db.session.commit()
    
    # Create access token
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': 'User created successfully',
        'user': user.to_dict(),
        'access_token': access_token
    }), 201

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data.get('username') or not data.get('password'):
        return jsonify({'error': 'Username and password are required'}), 400
    
    # Find user by username or email
    user = User.query.filter(
        (User.username == data['username']) | (User.email == data['username'])
    ).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({'error': 'Invalid credentials'}), 401
    
    if not user.is_active:
        return jsonify({'error': 'Account is deactivated'}), 401
    
    # Create access token
    access_token = create_access_token(identity=user.id)
    
    return jsonify({
        'message': 'Login successful',
        'user': user.to_dict(),
        'access_token': access_token
    })

@app.route('/api/auth/me', methods=['GET'])
@jwt_required()
def get_current_user():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify({'user': user.to_dict()})

@app.route('/api/auth/logout', methods=['POST'])
@jwt_required()
def logout():
    # In a production app, you might want to blacklist the token
    return jsonify({'message': 'Logout successful'})

# Protected admin routes decorator
def admin_required(f):
    @jwt_required()
    def decorated_function(*args, **kwargs):
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user or user.role != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        
        return f(*args, **kwargs)
    
    decorated_function.__name__ = f.__name__
    return decorated_function

# Categories
@app.route('/api/categories', methods=['GET'])
def get_categories():
    categories = Category.query.all()
    return jsonify([cat.to_dict() for cat in categories])

@app.route('/api/categories', methods=['POST'])
@admin_required
def create_category():
    data = request.get_json()
    
    category = Category(
        name=data['name'],
        description=data['description'],
        icon=data['icon']
    )
    
    db.session.add(category)
    db.session.commit()
    
    return jsonify(category.to_dict()), 201

@app.route('/api/categories/<int:category_id>', methods=['PUT'])
@admin_required
def update_category(category_id):
    category = Category.query.get_or_404(category_id)
    data = request.get_json()
    
    category.name = data['name']
    category.description = data['description']
    category.icon = data['icon']
    
    db.session.commit()
    
    return jsonify(category.to_dict())

@app.route('/api/categories/<int:category_id>', methods=['DELETE'])
@admin_required
def delete_category(category_id):
    category = Category.query.get_or_404(category_id)
    db.session.delete(category)
    db.session.commit()
    
    return '', 204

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

# Services
@app.route('/api/services', methods=['GET'])
def get_services():
    services = Service.query.all()
    return jsonify([service.to_dict() for service in services])

@app.route('/api/services', methods=['POST'])
@admin_required
def create_service():
    data = request.get_json()
    import json
    
    service = Service(
        title=data['title'],
        description=data['description'],
        features=json.dumps(data.get('features', [])),
        icon=data['icon'],
        color=data['color'],
        category=data['category'],
        is_active=data.get('isActive', True)
    )
    
    db.session.add(service)
    db.session.commit()
    
    return jsonify(service.to_dict()), 201

@app.route('/api/services/<int:service_id>', methods=['PUT'])
@admin_required
def update_service(service_id):
    service = Service.query.get_or_404(service_id)
    data = request.get_json()
    import json
    
    service.title = data['title']
    service.description = data['description']
    service.features = json.dumps(data.get('features', []))
    service.icon = data['icon']
    service.color = data['color']
    service.category = data['category']
    service.is_active = data.get('isActive', True)
    
    db.session.commit()
    
    return jsonify(service.to_dict())

@app.route('/api/services/<int:service_id>', methods=['DELETE'])
@admin_required
def delete_service(service_id):
    service = Service.query.get_or_404(service_id)
    db.session.delete(service)
    db.session.commit()
    
    return '', 204

# Initialize database
@app.before_request
def create_tables():
    if request.endpoint == 'static':
        return
        
    db.create_all()
    
    # Create admin user if no users exist
    if User.query.count() == 0:
        admin_user = User(
            username='admin',
            email='admin@bacomputer-services.com',
            role='admin'
        )
        admin_user.set_password('admin123')
        db.session.add(admin_user)
        
        # Create a regular user for testing
        regular_user = User(
            username='user',
            email='user@bacomputer-services.com',
            role='user'
        )
        regular_user.set_password('user123')
        db.session.add(regular_user)
        
        db.session.commit()
    
    # Add sample categories if tables are empty
    if Category.query.count() == 0:
        sample_categories = [
            Category(name='Ordinateurs', description='PC de bureau et stations de travail', icon='Monitor'),
            Category(name='Serveurs', description='Serveurs et solutions NAS', icon='Server'),
            Category(name='Sécurité & Alarmes', description='Caméras et systèmes de sécurité', icon='Camera'),
            Category(name='Imprimantes', description='Imprimantes et solutions d\'impression', icon='Printer'),
            Category(name='Portables', description='Ordinateurs portables', icon='Laptop'),
            Category(name='Stockage', description='Solutions de stockage', icon='HardDrive'),
            Category(name='Réseau', description='Équipements réseau', icon='Wifi'),
            Category(name='Accessoires', description='Accessoires informatiques', icon='Shield')
        ]
        
        for category in sample_categories:
            db.session.add(category)
        
        db.session.commit()

if __name__ == '__main__':
    app.run(debug=True, port=5000)