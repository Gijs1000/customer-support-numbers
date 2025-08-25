from datetime import datetime, timezone
from database import db

class Company(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False, index=True)
    website = db.Column(db.String(255), nullable=True, index=True, unique=True)
    numbers = db.relationship("PhoneNumber", back_populates="company", lazy=True)

class PhoneNumber(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    company_id = db.Column(db.Integer, db.ForeignKey('company.id'))
    company = db.relationship("Company", back_populates="numbers")
    number = db.Column(db.String(50), nullable=False)
    country = db.Column(db.String(5))
    verified = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))