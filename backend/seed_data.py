"""
Script pour initialiser la base de données avec des données de test
"""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']


async def seed_testimonials():
    """Ajouter les témoignages initiaux"""
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    testimonials = [
        {
            "id": str(uuid.uuid4()),
            "name": "Sophie Marchand",
            "company": "Particulier - Paris 18e",
            "text": "Un travail exceptionnel sur ma cuisine sur mesure ! Monsieur Rauf a su comprendre mes besoins et livrer un résultat magnifique. Très professionnel et soigné.",
            "rating": 5,
            "approved": True,
            "created_at": datetime.utcnow()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Thomas Dubois",
            "company": "Restaurant Le Gourmet",
            "text": "Nous avons fait appel à RAUF Menuiserie pour l'agencement de notre restaurant. Travail de qualité, respect des délais et excellent rapport qualité-prix !",
            "rating": 5,
            "approved": True,
            "created_at": datetime.utcnow()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Marie Lambert",
            "company": "Particulier - Goussainville",
            "text": "Dressing sur mesure parfaitement réalisé ! Artisan à l'écoute, conseils avisés et finitions impeccables. Je recommande vivement !",
            "rating": 5,
            "approved": True,
            "created_at": datetime.utcnow()
        }
    ]
    
    # Vérifier si des témoignages existent déjà
    existing_count = await db.testimonials.count_documents({})
    
    if existing_count == 0:
        result = await db.testimonials.insert_many(testimonials)
        print(f"✅ {len(result.inserted_ids)} témoignages ajoutés à la base de données")
    else:
        print(f"ℹ️ Base de données contient déjà {existing_count} témoignages")
    
    client.close()


if __name__ == "__main__":
    print("🌱 Initialisation de la base de données...")
    asyncio.run(seed_testimonials())
    print("✅ Terminé!")
