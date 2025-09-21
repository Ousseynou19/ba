from extensions import db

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