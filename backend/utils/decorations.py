from flask_jwt_extended import jwt_required, get_jwt_identity
from flask import jsonify
from models.user import User

def admin_required(f):
    @jwt_required()
    def wrapper(*args, **kwargs):
        user = User.query.get(get_jwt_identity())
        if not user or user.role != "admin":
            return jsonify({"error": "Admin access required"}), 403
        return f(*args, **kwargs)
    wrapper.__name__ = f.__name__
    return wrapper
