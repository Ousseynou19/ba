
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