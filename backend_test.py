import requests
import sys
import json
from datetime import datetime

class NervioAPITester:
    def __init__(self, base_url="http://localhost:3000"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            print(f"Response Status: {response.status_code}")
            print(f"Response Headers: {dict(response.headers)}")
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response Data: {response_data}")
                except:
                    print(f"Response Text: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response Text: {response.text[:200]}...")

            return success, response

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timeout")
            return False, None
        except requests.exceptions.ConnectionError:
            print(f"❌ Failed - Connection error")
            return False, None
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, None

    def test_vapi_generate_get(self):
        """Test GET /api/vapi/generate endpoint"""
        success, response = self.run_test(
            "VAPI Generate GET",
            "GET",
            "api/vapi/generate",
            200
        )
        return success

    def test_vapi_generate_post(self):
        """Test POST /api/vapi/generate endpoint"""
        test_data = {
            "type": "technical",
            "role": "Software Engineer",
            "level": "mid",
            "techstack": "React,Node.js,MongoDB",
            "amount": 5,
            "userid": "test-user-123"
        }
        
        success, response = self.run_test(
            "VAPI Generate POST",
            "POST",
            "api/vapi/generate",
            200,
            data=test_data
        )
        return success

    def test_homepage_accessibility(self):
        """Test if homepage is accessible"""
        success, response = self.run_test(
            "Homepage Accessibility",
            "GET",
            "",
            200
        )
        return success

def main():
    print("🚀 Starting Nervio API Testing...")
    print("=" * 50)
    
    # Setup
    tester = NervioAPITester("http://localhost:3000")
    
    # Run tests
    print("\n📋 Running API Tests...")
    
    # Test homepage accessibility
    tester.test_homepage_accessibility()
    
    # Test VAPI endpoints
    tester.test_vapi_generate_get()
    tester.test_vapi_generate_post()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️ Some tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())