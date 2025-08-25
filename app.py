from flask import Flask, request, jsonify
from flask_cors import CORS
from database import db
from models import Company, PhoneNumber

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Database config (SQLite for MVP)
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///support.db"
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    db.init_app(app)

    with app.app_context():
        db.create_all()

    # --- Routes --- 

    @app.route("/search", methods=["GET"])
    def search():
        query = request.args.get("query", "").lower()
        country = request.args.get("country")

        if not query:
            return jsonify({"companies": []})
        
        companies = Company.query.filter(Company.name.ilike(f"%{query}%")).all()
        results = []

        for company in companies:
            # Get all phone numbers for the company
            numbers = [
                {
                    "id": n.id,
                    "number": n.number,
                    "country": n.country,
                    "verified": n.verified,
                }
                for n in company.numbers
                if not country or n.country == country
            ]
        
            # Get company information
            results.append({
                "id": company.id,
                "name": company.name,
                "website": company.website,
                "numbers": numbers
            })
        
        return jsonify({"companies": results})
        
    @app.route("/submit", methods=["POST"])
    def submit():
        data = request.json

        #TODO: uitgebreidere validatie toevoegen
            # - Geen country mag alleen als er maar één nummer is
            # - Als geen country, default naar het country waar het bedrijf vandaan komt
        if not data or "company" not in data or "number" not in data:
            return jsonify({"success": False, "message": "Misisng required fields"}), 400
        
        company_name = data["company"].strip()
        number = data["number"].strip()
        country = data.get("country", "").strip()

        company = Company.query.filter_by(name=company_name).first()

        # If company doesn't exist in the DB yet, add it
        if not company:
            company = Company(name=company_name)
            db.session.add(company)
            db.session.commit()

        phone = PhoneNumber(
            #XXX: if company was just added, how will we know its ID?
            company_id=company.id,
            number=number,
            country=country,
            verified=False,
        )
        db.session.add(phone)
        db.session.commit()

        return jsonify({"success": True, "message": "Number submitted and pending verification."})
    
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)

        

