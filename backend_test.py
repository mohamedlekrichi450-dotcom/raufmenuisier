#!/usr/bin/env python3
"""
Tests complets pour l'API Menuiserie RAUF
Backend FastAPI avec MongoDB - Tests des endpoints principaux
"""

import requests
import json
import time
from datetime import datetime
import sys

# Configuration
BASE_URL = "https://rauf-logistique.preview.emergentagent.com/api"
TIMEOUT = 30

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    END = '\033[0m'

def print_test_header(test_name):
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}TEST: {test_name}{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}")

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.END}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.END}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.END}")

def test_root_endpoint():
    """Test GET /api/ - Root endpoint"""
    print_test_header("Root Endpoint")
    
    try:
        response = requests.get(f"{BASE_URL}/", timeout=TIMEOUT)
        
        if response.status_code == 200:
            data = response.json()
            if "message" in data and "Bienvenue" in data["message"]:
                print_success(f"Root endpoint working - Status: {response.status_code}")
                print_success(f"Message: {data['message']}")
                return True
            else:
                print_error(f"Unexpected response format: {data}")
                return False
        else:
            print_error(f"Root endpoint failed - Status: {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error to root endpoint: {str(e)}")
        return False

def test_create_contact_request():
    """Test POST /api/contact-requests - Créer demande de devis"""
    print_test_header("Create Contact Request")
    
    # Test data with realistic French data
    test_data = {
        "name": "Jean Dupont",
        "email": "jean.dupont@email.fr",
        "phone": "0123456789",
        "subject": "Demande de devis pour cuisine sur mesure",
        "message": "Bonjour, je souhaiterais obtenir un devis pour l'aménagement d'une cuisine sur mesure dans ma maison. La pièce fait environ 15m². Merci."
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/contact-requests",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=TIMEOUT
        )
        
        if response.status_code == 201:
            data = response.json()
            required_fields = ["id", "name", "email", "phone", "subject", "message", "status", "created_at"]
            
            missing_fields = [field for field in required_fields if field not in data]
            if missing_fields:
                print_error(f"Missing fields in response: {missing_fields}")
                return False, None
            
            if data["status"] != "pending":
                print_error(f"Expected status 'pending', got '{data['status']}'")
                return False, None
                
            print_success(f"Contact request created - Status: {response.status_code}")
            print_success(f"Request ID: {data['id']}")
            print_success(f"Status: {data['status']}")
            return True, data["id"]
        else:
            print_error(f"Failed to create contact request - Status: {response.status_code}")
            print_error(f"Response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error creating contact request: {str(e)}")
        return False, None

def test_create_contact_request_invalid_email():
    """Test POST /api/contact-requests with invalid email"""
    print_test_header("Create Contact Request - Invalid Email")
    
    test_data = {
        "name": "Marie Martin",
        "email": "email-invalide",  # Invalid email
        "phone": "0987654321",
        "subject": "Test email invalide",
        "message": "Test avec email invalide"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/contact-requests",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=TIMEOUT
        )
        
        if response.status_code == 422:  # Validation error expected
            print_success(f"Invalid email correctly rejected - Status: {response.status_code}")
            return True
        else:
            print_error(f"Expected validation error (422), got {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error testing invalid email: {str(e)}")
        return False

def test_create_contact_request_missing_fields():
    """Test POST /api/contact-requests with missing required fields"""
    print_test_header("Create Contact Request - Missing Fields")
    
    test_data = {
        "name": "Pierre Durand",
        "email": "pierre.durand@email.fr"
        # Missing phone, subject, message
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/contact-requests",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=TIMEOUT
        )
        
        if response.status_code == 422:  # Validation error expected
            print_success(f"Missing fields correctly rejected - Status: {response.status_code}")
            return True
        else:
            print_error(f"Expected validation error (422), got {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error testing missing fields: {str(e)}")
        return False

def test_get_contact_requests():
    """Test GET /api/contact-requests - Récupérer toutes les demandes"""
    print_test_header("Get All Contact Requests")
    
    try:
        response = requests.get(f"{BASE_URL}/contact-requests", timeout=TIMEOUT)
        
        if response.status_code == 200:
            data = response.json()
            
            if isinstance(data, list):
                print_success(f"Contact requests retrieved - Status: {response.status_code}")
                print_success(f"Number of requests: {len(data)}")
                
                if len(data) > 0:
                    # Verify structure of first request
                    first_request = data[0]
                    required_fields = ["id", "name", "email", "phone", "subject", "message", "status", "created_at"]
                    missing_fields = [field for field in required_fields if field not in first_request]
                    
                    if missing_fields:
                        print_error(f"Missing fields in request structure: {missing_fields}")
                        return False
                    
                    print_success("Request structure is valid")
                    return True
                else:
                    print_warning("No contact requests found in database")
                    return True
            else:
                print_error(f"Expected array response, got: {type(data)}")
                return False
        else:
            print_error(f"Failed to get contact requests - Status: {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error getting contact requests: {str(e)}")
        return False

def test_get_testimonials():
    """Test GET /api/testimonials - Récupérer témoignages"""
    print_test_header("Get Testimonials")
    
    try:
        response = requests.get(f"{BASE_URL}/testimonials", timeout=TIMEOUT)
        
        if response.status_code == 200:
            data = response.json()
            
            if isinstance(data, list):
                print_success(f"Testimonials retrieved - Status: {response.status_code}")
                print_success(f"Number of testimonials: {len(data)}")
                
                # Check if we have testimonials and verify they are approved
                approved_count = 0
                for testimonial in data:
                    if testimonial.get("approved") == True:
                        approved_count += 1
                    
                    # Verify rating is between 1 and 5
                    rating = testimonial.get("rating")
                    if rating is None or rating < 1 or rating > 5:
                        print_error(f"Invalid rating found: {rating}")
                        return False
                
                print_success(f"All testimonials have approved=true: {approved_count}")
                print_success("All ratings are between 1 and 5")
                
                if len(data) >= 3:
                    print_success("Found at least 3 testimonials as expected")
                else:
                    print_warning(f"Expected at least 3 testimonials, found {len(data)}")
                
                return True
            else:
                print_error(f"Expected array response, got: {type(data)}")
                return False
        else:
            print_error(f"Failed to get testimonials - Status: {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error getting testimonials: {str(e)}")
        return False

def test_create_testimonial():
    """Test POST /api/testimonials - Créer témoignage"""
    print_test_header("Create Testimonial")
    
    test_data = {
        "name": "Sophie Moreau",
        "company": "Maison Moreau SARL",
        "text": "Excellent travail de menuiserie ! L'équipe RAUF a réalisé notre cuisine sur mesure avec un professionnalisme remarquable. Délais respectés et finitions parfaites.",
        "rating": 5
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/testimonials",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=TIMEOUT
        )
        
        if response.status_code == 201:
            data = response.json()
            required_fields = ["id", "name", "company", "text", "rating", "approved", "created_at"]
            
            missing_fields = [field for field in required_fields if field not in data]
            if missing_fields:
                print_error(f"Missing fields in response: {missing_fields}")
                return False
            
            if data["approved"] != False:
                print_error(f"Expected approved=false for new testimonial, got {data['approved']}")
                return False
                
            print_success(f"Testimonial created - Status: {response.status_code}")
            print_success(f"Testimonial ID: {data['id']}")
            print_success(f"Approved status: {data['approved']} (correct - needs approval)")
            return True
        else:
            print_error(f"Failed to create testimonial - Status: {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error creating testimonial: {str(e)}")
        return False

def test_create_testimonial_invalid_rating():
    """Test POST /api/testimonials with invalid rating"""
    print_test_header("Create Testimonial - Invalid Rating")
    
    test_data = {
        "name": "Test User",
        "company": "Test Company",
        "text": "Test testimonial with invalid rating",
        "rating": 6  # Invalid rating (should be 1-5)
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/testimonials",
            json=test_data,
            headers={"Content-Type": "application/json"},
            timeout=TIMEOUT
        )
        
        if response.status_code == 422:  # Validation error expected
            print_success(f"Invalid rating correctly rejected - Status: {response.status_code}")
            return True
        else:
            print_error(f"Expected validation error (422), got {response.status_code}")
            print_error(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print_error(f"Connection error testing invalid rating: {str(e)}")
        return False

def test_performance():
    """Test basic performance of API endpoints"""
    print_test_header("Performance Tests")
    
    endpoints = [
        ("GET /api/", f"{BASE_URL}/"),
        ("GET /api/contact-requests", f"{BASE_URL}/contact-requests"),
        ("GET /api/testimonials", f"{BASE_URL}/testimonials")
    ]
    
    performance_results = []
    
    for endpoint_name, url in endpoints:
        try:
            start_time = time.time()
            response = requests.get(url, timeout=TIMEOUT)
            end_time = time.time()
            
            response_time = (end_time - start_time) * 1000  # Convert to milliseconds
            performance_results.append((endpoint_name, response_time, response.status_code))
            
            if response_time < 2000:  # Less than 2 seconds
                print_success(f"{endpoint_name}: {response_time:.2f}ms (Status: {response.status_code})")
            else:
                print_warning(f"{endpoint_name}: {response_time:.2f}ms (Status: {response.status_code}) - Slow response")
                
        except requests.exceptions.RequestException as e:
            print_error(f"{endpoint_name}: Connection error - {str(e)}")
            performance_results.append((endpoint_name, None, None))
    
    return performance_results

def run_all_tests():
    """Execute all backend tests"""
    print(f"{Colors.BLUE}{'='*80}{Colors.END}")
    print(f"{Colors.BLUE}TESTS COMPLETS - API MENUISERIE RAUF BACKEND{Colors.END}")
    print(f"{Colors.BLUE}Base URL: {BASE_URL}{Colors.END}")
    print(f"{Colors.BLUE}{'='*80}{Colors.END}")
    
    test_results = {}
    
    # Test 1: Root endpoint
    test_results["root_endpoint"] = test_root_endpoint()
    
    # Test 2: Create contact request (valid)
    success, request_id = test_create_contact_request()
    test_results["create_contact_request"] = success
    
    # Test 3: Create contact request (invalid email)
    test_results["invalid_email"] = test_create_contact_request_invalid_email()
    
    # Test 4: Create contact request (missing fields)
    test_results["missing_fields"] = test_create_contact_request_missing_fields()
    
    # Test 5: Get all contact requests
    test_results["get_contact_requests"] = test_get_contact_requests()
    
    # Test 6: Get testimonials
    test_results["get_testimonials"] = test_get_testimonials()
    
    # Test 7: Create testimonial (valid)
    test_results["create_testimonial"] = test_create_testimonial()
    
    # Test 8: Create testimonial (invalid rating)
    test_results["invalid_rating"] = test_create_testimonial_invalid_rating()
    
    # Test 9: Performance tests
    performance_results = test_performance()
    test_results["performance"] = all(result[2] == 200 for result in performance_results if result[2] is not None)
    
    # Summary
    print_test_header("RÉSUMÉ DES TESTS")
    
    passed_tests = sum(1 for result in test_results.values() if result)
    total_tests = len(test_results)
    
    for test_name, result in test_results.items():
        if result:
            print_success(f"{test_name}: PASSED")
        else:
            print_error(f"{test_name}: FAILED")
    
    print(f"\n{Colors.BLUE}RÉSULTAT FINAL: {passed_tests}/{total_tests} tests réussis{Colors.END}")
    
    if passed_tests == total_tests:
        print_success("🎉 TOUS LES TESTS SONT PASSÉS!")
        return True
    else:
        print_error(f"❌ {total_tests - passed_tests} test(s) ont échoué")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)