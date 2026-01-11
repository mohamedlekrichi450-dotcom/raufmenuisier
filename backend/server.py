from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime
from enum import Enum


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Enums
class RequestStatus(str, Enum):
    pending = "pending"
    contacted = "contacted"
    completed = "completed"


# Models for Contact Requests
class ContactRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    subject: str
    message: str


class ContactRequest(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    subject: str
    message: str
    status: RequestStatus = RequestStatus.pending
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Models for Testimonials
class TestimonialCreate(BaseModel):
    name: str
    company: str
    text: str
    rating: int = Field(ge=1, le=5)


class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: str
    text: str
    rating: int = Field(ge=1, le=5)
    approved: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)


# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "API Menuiserie RAUF - Bienvenue"}


# Contact Requests Endpoints
@api_router.post("/contact-requests", response_model=ContactRequest, status_code=201)
async def create_contact_request(request_data: ContactRequestCreate):
    """
    Créer une nouvelle demande de devis
    """
    try:
        contact_dict = request_data.dict()
        contact_obj = ContactRequest(**contact_dict)
        
        # Insert into database
        result = await db.contact_requests.insert_one(contact_obj.dict())
        
        if result.inserted_id:
            logger.info(f"Nouvelle demande de devis créée: {contact_obj.id}")
            return contact_obj
        else:
            raise HTTPException(status_code=500, detail="Erreur lors de la création de la demande")
    
    except Exception as e:
        logger.error(f"Erreur création demande: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


@api_router.get("/contact-requests", response_model=List[ContactRequest])
async def get_contact_requests(status: Optional[RequestStatus] = None):
    """
    Récupérer toutes les demandes de devis (optionnellement filtrées par statut)
    """
    try:
        query = {}
        if status:
            query["status"] = status
        
        requests = await db.contact_requests.find(query).sort("created_at", -1).to_list(1000)
        return [ContactRequest(**request) for request in requests]
    
    except Exception as e:
        logger.error(f"Erreur récupération demandes: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


@api_router.get("/contact-requests/{request_id}", response_model=ContactRequest)
async def get_contact_request(request_id: str):
    """
    Récupérer une demande de devis spécifique
    """
    try:
        request = await db.contact_requests.find_one({"id": request_id})
        
        if not request:
            raise HTTPException(status_code=404, detail="Demande non trouvée")
        
        return ContactRequest(**request)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Erreur récupération demande: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


# Testimonials Endpoints
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials(approved_only: bool = True):
    """
    Récupérer les témoignages (par défaut uniquement les approuvés)
    """
    try:
        query = {"approved": True} if approved_only else {}
        testimonials = await db.testimonials.find(query).sort("created_at", -1).to_list(100)
        return [Testimonial(**testimonial) for testimonial in testimonials]
    
    except Exception as e:
        logger.error(f"Erreur récupération témoignages: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


@api_router.post("/testimonials", response_model=Testimonial, status_code=201)
async def create_testimonial(testimonial_data: TestimonialCreate):
    """
    Créer un nouveau témoignage (nécessite approbation)
    """
    try:
        testimonial_dict = testimonial_data.dict()
        testimonial_obj = Testimonial(**testimonial_dict)
        
        # Insert into database
        result = await db.testimonials.insert_one(testimonial_obj.dict())
        
        if result.inserted_id:
            logger.info(f"Nouveau témoignage créé: {testimonial_obj.id}")
            return testimonial_obj
        else:
            raise HTTPException(status_code=500, detail="Erreur lors de la création du témoignage")
    
    except Exception as e:
        logger.error(f"Erreur création témoignage: {str(e)}")
        raise HTTPException(status_code=500, detail="Erreur serveur")


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()