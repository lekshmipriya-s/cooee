import React, { useState, useEffect } from 'react';
import { Transition, animated } from '@react-spring/web';


const allCountries = [
  { name: 'Canada', code: 'CA' },
  { name: 'United States', code: 'US' },
  { name: 'Australia', code: 'AU' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'United Kingdom', code: 'GB' },
  { name: 'Germany', code: 'DE' },
  { name: 'France', code: 'FR' },
  { name: 'Japan', code: 'JP' },
  { name: 'India', code: 'IN' },
  { name: 'China', code: 'CN' },
  { name: 'Brazil', code: 'BR' },
  { name: 'Mexico', code: 'MX' },
  { name: 'South Africa', code: 'ZA' },
  { name: 'Argentina', code: 'AR' },
];

const mockNumbersData = {
  'US': [
    '+1 (555) 0101-2345',
    '+1 (555) 0102-3456',
    '+1 (555) 0103-4567',
    '+1 (555) 0104-5678',
    '+1 (555) 0105-6789',
    '+1 (555) 0106-7890',
    '+1 (555) 0107-8901',
  ],
  'CA': [
    '+1 (416) 0101-2345',
    '+1 (416) 0102-3456',
    '+1 (416) 0103-4567',
    '+1 (416) 0104-5678',
    '+1 (416) 0105-6789',
    '+1 (416) 0106-7890',
  ],
  'AU': [
    '+61 (02) 0101-2345',
    '+61 (02) 0102-3456',
    '+61 (02) 0103-4567',
    '+61 (02) 0104-5678',
    '+61 (02) 0105-6789',
    '+61 (02) 0106-7890',
    '+61 (02) 0107-8901',
    '+61 (02) 0108-9012',
  ],
  'NL': [
    '+31 (20) 0101-2345',
    '+31 (20) 0102-3456',
    '+31 (20) 0103-4567',
    '+31 (20) 0104-5678',
    '+31 (20) 0105-6789',
    '+31 (20) 0106-7890',
  ],
  'GB': [
    '+44 (20) 0101-2345',
    '+44 (20) 0102-3456',
    '+44 (20) 0103-4567',
    '+44 (20) 0104-5678',
    '+44 (20) 0105-6789',
  ],
  'DE': [
    '+49 (30) 0101-2345',
    '+49 (30) 0102-3456',
    '+49 (30) 0103-4567',
  ],
  'FR': [
    '+33 (1) 0101-2345',
    '+33 (1) 0102-3456',
  ],
  'JP': [
    '+81 (3) 0101-2345',
  ],
  'IN': [
    '+91 (11) 0101-2345',
    '+91 (11) 0102-3456',
    '+91 (11) 0103-4567',
  ],
  'CN': [
    '+86 (10) 0101-2345',
    '+86 (10) 0102-3456',
  ],
  'BR': [
    '+55 (11) 0101-2345',
  ],
  'MX': [
    '+52 (55) 0101-2345',
  ],
  'ZA': [
    '+27 (11) 0101-2345',
  ],
  'AR': [
    '+54 (11) 0101-2345',
  ],
};

const phoneCodes = {
  'US': '+1',
  'CA': '+1',
  'AU': '+61',
  'NL': '+31',
  'GB': '+44',
  'DE': '+49',
  'FR': '+33',
  'JP': '+81',
  'IN': '+91',
  'CN': '+86',
  'BR': '+55',
  'MX': '+52',
  'ZA': '+27',
  'AR': '+54',
};


const plans = [
  {
    name: 'Basic',
    price: 5,
    features: ['Unlimited Calls & SMS', 'Voice Mail'],
  },
  {
    name: 'Premium',
    price: 10,
    features: ['All Basic features', 'International Calls', 'Call Recording', 'SMS Integration'],
  },
];

const exchangeRates = {
  'USD': 1,
  'CAD': 1.35,
  'AUD': 1.50,
  'EUR': 0.92,
  'GBP': 0.79,
  'INR': 83.2,
};

const currencySymbols = {
  'USD': '$',
  'CAD': 'C$',
  'AUD': 'A$',
  'EUR': '€',
  'GBP': '£',
  'INR': '₹',
};

const steps = {
  SELECT_NUMBER_FLOW: 'SELECT_NUMBER_FLOW',
  PLAN_SELECTION: 'PLAN_SELECTION',
  REGISTER_ACCOUNT: 'REGISTER_ACCOUNT',
  CONFIRMATION: 'CONFIRMATION',
};


const App = () => {
  const [currentStep, setCurrentStep] = useState(steps.SELECT_NUMBER_FLOW);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedNumber, setSelectedNumber] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState('+1');
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [upiId, setUpiId] = useState('');
  const [upiTimer, setUpiTimer] = useState(null);
  const [upiPaymentStatus, setUpiPaymentStatus] = useState('idle'); // 'idle', 'pending', 'confirmed', 'failed'

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [countrySearchQuery, setCountrySearchQuery] = useState('');
  const [numberSearchQuery, setNumberSearchQuery] = useState('');
  const [showAllCountries, setShowAllCountries] = useState(false);
  const [filteredNumbers, setFilteredNumbers] = useState([]);
  
 
  const [progress, setProgress] = useState(0);

  
  const [formErrors, setFormErrors] = useState({});

  
  useEffect(() => {
    const stepOrder = Object.values(steps);
    const currentStepIndex = stepOrder.indexOf(currentStep);
    const progressWidth = ((currentStepIndex + 1) / stepOrder.length) * 100;
    setProgress(progressWidth);
  }, [currentStep]);


 
  useEffect(() => {
    let timerInterval = null;
    if (upiPaymentStatus === 'pending') {
      let timeLeft = 600; 
      setUpiTimer(timeLeft);
      timerInterval = setInterval(() => {
        setUpiTimer(prevTime => {
          if (prevTime <= 1) {
            clearInterval(timerInterval);
            setUpiPaymentStatus('failed');
            setMessage('UPI payment timed out. Please try again.');
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
    return () => clearInterval(timerInterval);
  }, [upiPaymentStatus]);

  
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        setMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  
  useEffect(() => {
    if (selectedCountry && numberSearchQuery) {
      const numbers = mockNumbersData[selectedCountry.code] || [];
      const filtered = numbers.filter(number => 
        number.replace(/[^0-9]/g, '').includes(numberSearchQuery.replace(/[^0-9]/g, ''))
      );
      setFilteredNumbers(filtered);
    } else if (selectedCountry) {
      setFilteredNumbers(mockNumbersData[selectedCountry.code] || []);
    } else {
      setFilteredNumbers([]);
    }
  }, [selectedCountry, numberSearchQuery]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const convertPrice = (price) => {
    if (!exchangeRates[selectedCurrency]) return price;
    return (price * exchangeRates[selectedCurrency]).toFixed(2);
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setSelectedNumber(null); 
  
    setNumberSearchQuery('');
  };

  const handleNumberSelect = (number) => {
    setSelectedNumber(number);
    
  };

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleProceedToNextStep = () => {
    switch (currentStep) {
      case steps.SELECT_NUMBER_FLOW:
        if (selectedNumber) setCurrentStep(steps.PLAN_SELECTION);
        break;
      case steps.PLAN_SELECTION:
        if (selectedPlan) setCurrentStep(steps.REGISTER_ACCOUNT);
        break;
      default:
        break;
    }
  };

  const handleBack = () => {
    switch (currentStep) {
      case steps.PLAN_SELECTION:
        setCurrentStep(steps.SELECT_NUMBER_FLOW);
        break;
      case steps.REGISTER_ACCOUNT:
        setCurrentStep(steps.PLAN_SELECTION);
        break;
      case steps.CONFIRMATION:
        setCurrentStep(steps.REGISTER_ACCOUNT);
        break;
      default:
        break;
    }
  };

  const validateForm = () => {
    const errors = {};
    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   
    const phoneRegex = /^\d+$/;
    const cardRegex = /^\d{16}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    const cvcRegex = /^\d{3,4}$/;
    const upiRegex = /^[a-zA-Z0-9.\-_]+@[a-zA-Z0-9.\-_]+$/;

    if (!nameRegex.test(firstName)) { errors.firstName = 'First name must contain only letters.'; }
    if (!nameRegex.test(lastName)) { errors.lastName = 'Last name must contain only letters.'; }
    if (!emailRegex.test(email)) { errors.email = 'Please enter a valid email address.'; }
    if (!phoneRegex.test(phoneNumber.replace(/[^0-9]/g, ''))) { errors.phoneNumber = 'Phone number must contain only numbers.'; }

    if (paymentMethod === 'creditCard') {
      if (!cardRegex.test(cardNumber)) { errors.cardNumber = 'Card number must be exactly 16 digits.'; }
      if (!expiryRegex.test(expiry)) { errors.expiry = 'Expiry date must be in MM/YY format.'; }
      if (!cvcRegex.test(cvc)) { errors.cvc = 'CVC must be 3 or 4 digits.'; }
    } else if (paymentMethod === 'upi') {
      if (!upiRegex.test(upiId)) { errors.upiId = 'Please enter a valid UPI ID (e.g., username@bank).'; }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  
  const isFormValid = () => {
    const nameRegex = /^[A-Za-z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    const phoneRegex = /^\d+$/;
    const cardRegex = /^\d{16}$/;
    const expiryRegex = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    const cvcRegex = /^\d{3,4}$/;
    const upiRegex = /^[a-zA-Z0-9.\-_]+@[a-zA-Z0-9.\-_]+$/;
  
    
    if (!firstName || !lastName || !email || !phoneNumber) return false;
    if (!nameRegex.test(firstName) || !nameRegex.test(lastName) || !emailRegex.test(email) || !phoneRegex.test(phoneNumber.replace(/[^0-9]/g, ''))) return false;

    
    if (paymentMethod === 'creditCard') {
        if (!cardNumber || !expiry || !cvc) return false;
        if (!cardRegex.test(cardNumber) || !expiryRegex.test(expiry) || !cvcRegex.test(cvc)) return false;
    } else if (paymentMethod === 'upi') {
        if (!upiId) return false;
        if (!upiRegex.test(upiId)) return false;
    }

    return true;
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    if (!validateForm()) {
      setIsLoading(false);
      setMessage('Please correct the form errors before proceeding.');
      return;
    }

    if (paymentMethod === 'creditCard') {
      try {
        await processPayment();
        setCurrentStep(steps.CONFIRMATION);
      } catch (error) {
        console.error(error);
        setMessage('Payment failed. Please try again.');
      }
    } else if (paymentMethod === 'upi') {
      setUpiPaymentStatus('pending');
      setIsLoading(false);
      setTimeout(() => {
        
        setUpiPaymentStatus('confirmed');
        setCurrentStep(steps.CONFIRMATION);
      }, 5000); 
    }
    setIsLoading(false);
  };

  const processPayment = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const success = Math.random() > 0.1; 
        if (success) {
          resolve('Payment Successful');
        } else {
          reject('Payment Failed');
        }
      }, 2000);
    });
  };

  const handleRefreshNumbers = () => {
    setIsLoading(true);
    setSelectedNumber(null);
    
    setTimeout(() => {
      
      const newNumbers = [...mockNumbersData[selectedCountry.code]].sort(() => 0.5 - Math.random());
      mockNumbersData[selectedCountry.code] = newNumbers;
      setIsLoading(false);
    }, 1000);
  };


  const popularCountries = allCountries.slice(0, 5);
  const filteredCountries = allCountries.filter(country =>
    country.name.toLowerCase().includes(countrySearchQuery.toLowerCase())
  );
  
  const renderStepContent = () => {
    switch (currentStep) {
      case steps.SELECT_NUMBER_FLOW:
        return (
          <div className="w-full">
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold">Select a country</h2>
              <p className="text-sm text-gray-500">What country's mobile number do you want?</p>
              <div className="relative mb-6">
                <input
                  type="text"
                  placeholder="Search for a country..."
                  className="w-full px-4 py-2 rounded-xl bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => setCountrySearchQuery(e.target.value)}
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              
              {showAllCountries ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {filteredCountries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => handleCountrySelect(country)}
                      className={`flex flex-col items-center p-4 rounded-xl shadow-lg border-2 transition-all duration-300 transform hover:scale-105 ${selectedCountry?.code === country.code ? 'border-blue-500' : 'border-gray-600'}`}
                    >
                      <img src={`https://flagsapi.com/${country.code}/flat/64.png`} alt={`${country.name} flag`} className="w-12 h-12 mb-2 rounded-full" />
                      <span className="text-sm font-medium">{country.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold">Popular countries</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {popularCountries.map((country) => (
                      <button
                        key={country.code}
                        onClick={() => handleCountrySelect(country)}
                        className={`flex flex-col items-center p-4 rounded-xl shadow-lg border-2 transition-all duration-300 transform hover:scale-105 ${selectedCountry?.code === country.code ? 'border-blue-500' : 'border-gray-600'}`}
                      >
                        <img src={`https://flagsapi.com/${country.code}/flat/64.png`} alt={`${country.name} flag`} className="w-12 h-12 mb-2 rounded-full" />
                        <span className="text-sm font-medium">{country.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <button
                onClick={() => setShowAllCountries(!showAllCountries)}
                className="w-full px-6 py-3 font-semibold rounded-xl bg-gray-700 text-gray-200 hover:bg-gray-600 transition-colors duration-300"
              >
                {showAllCountries ? 'Show Popular Countries' : 'View All Countries'}
              </button>

              {selectedCountry && (
                <p className="text-md text-green-400 mt-4 text-center">You have selected: {selectedCountry.name}</p>
              )}
              
              {selectedCountry ? (
                <>
                  <h3 className="text-lg font-semibold mt-8">Select your number</h3>
                  <p className="text-sm text-gray-500">Select any of these numbers or click refresh to get a new set of recommended ones.</p>
                  <div className="relative mb-6">
                    <input
                      type="text"
                      placeholder="Search for a number pattern..."
                      className="w-full px-4 py-2 rounded-xl bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      onChange={(e) => setNumberSearchQuery(e.target.value)}
                    />
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {isLoading ? (
                    <div className="flex justify-center items-center h-40">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-blue-500 border-t-transparent"></div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {filteredNumbers.map((number) => (
                        <button
                          key={number}
                          onClick={() => handleNumberSelect(number)}
                          className={`bg-gray-700 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-2 ${selectedNumber === number ? 'border-blue-500' : 'border-transparent'}`}
                        >
                          <span className="font-mono text-lg">{number}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-4">
                    <div className="space-x-4">
                      <button
                        onClick={handleRefreshNumbers}
                        className="px-4 py-2 text-sm font-semibold rounded-xl bg-gray-700 text-gray-200 hover:bg-gray-600 transition-colors duration-300"
                      >
                        Refresh
                      </button>
                    </div>
                    <button
                      onClick={handleProceedToNextStep}
                      disabled={!selectedNumber}
                      className={`px-6 py-3 font-semibold rounded-xl transition-colors duration-300
                        ${(selectedNumber) ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
                    >
                      Continue
                    </button>
                  </div>
                </>
              ) : (
                <h3 className="text-lg font-semibold mt-8 text-center text-gray-400">Choose a country first to see the available numbers.</h3>
              )}
            </div>
          </div>
        );
      case steps.PLAN_SELECTION:
        return (
          <div className="w-full">
            <div className="space-y-8">
              <div className="flex justify-between items-center mb-6">
                <button onClick={handleBack} className="flex items-center text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Back
                </button>
                <select
                  value={selectedCurrency}
                  onChange={(e) => setSelectedCurrency(e.target.value)}
                  className="bg-gray-700 p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {Object.keys(exchangeRates).map(currency => (
                    <option key={currency} value={currency}>{currency}</option>
                  ))}
                </select>
              </div>
              <h2 className="text-2xl font-semibold mb-6 text-center">Choose Your Plan</h2>
              <p className="text-center text-gray-600">Selected Number: <span className="font-mono font-bold">{selectedNumber}</span></p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    onClick={() => handlePlanSelect(plan)}
                    className={`bg-gray-700 p-6 rounded-xl shadow-lg border-2 cursor-pointer transition-all duration-300 transform hover:scale-105
                      ${selectedPlan?.name === plan.name ? 'border-blue-500' : 'border-transparent'}`}
                  >
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-4xl font-extrabold text-blue-500">
                      {currencySymbols[selectedCurrency]}{convertPrice(plan.price)}
                      <span className="text-lg text-gray-400">/month</span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center text-gray-300">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="flex justify-end pt-8">
                <button
                  onClick={handleProceedToNextStep}
                  disabled={!selectedPlan}
                  className={`px-6 py-3 font-semibold rounded-xl transition-colors duration-300
                    ${selectedPlan ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        );
      case steps.REGISTER_ACCOUNT:
        return (
          <div className="w-full">
            <div className="space-y-6">
              <div className="flex justify-start mb-6">
                <button onClick={handleBack} className="flex items-center text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Back
                </button>
              </div>
              <h2 className="text-2xl font-semibold mb-6 text-center">Register & Pay</h2>
              <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-2">Order Summary</h3>
                <p className="text-gray-300"><span className="font-semibold">Number:</span> <span className="font-mono">{selectedNumber}</span></p>
                <p className="text-gray-300"><span className="font-semibold">Plan:</span> {selectedPlan.name}</p>
                <p className="text-gray-300"><span className="font-semibold">Price:</span> {currencySymbols[selectedCurrency]}{convertPrice(selectedPlan?.price)}/month</p>
              </div>
              <form onSubmit={handlePayment} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName"value={firstName} onChange={(e) => {setFirstName(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"required/>
                    {formErrors.firstName && <span className="text-red-400 text-sm">{formErrors.firstName}</span>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" value={lastName} onChange={(e) => {setLastName(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:focus:ring-blue-500" required />
                    {formErrors.lastName && <span className="text-red-400 text-sm">{formErrors.lastName}</span>}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="email">Email Address</label>
                  <input type="email" id="email" value={email} onChange={(e) => {setEmail(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                  {formErrors.email && <span className="text-red-400 text-sm">{formErrors.email}</span>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1" htmlFor="phoneNumber">Phone Number</label>
                  <div className="flex rounded-xl bg-gray-800 focus-within:ring-2 focus-within:ring-blue-500">
                    <select
                      value={selectedCountryCode}
                      onChange={(e) => setSelectedCountryCode(e.target.value)}
                      className="bg-gray-800 p-2 rounded-l-xl focus:outline-none"
                    >
                      {Object.keys(phoneCodes).map(code => (
                        <option key={code} value={phoneCodes[code]}>{phoneCodes[code]}</option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      id="phoneNumber"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''))} // only allow numbers
                      className="w-full px-4 py-2 rounded-r-xl bg-gray-800 focus:outline-none"
                      
                      required
                    />
                  </div>
                  {formErrors.phoneNumber && <span className="text-red-400 text-sm">{formErrors.phoneNumber}</span>}
                </div>


                {/* Payment Options */}
                <div>
                  <label className="block text-sm font-medium mb-2">Select Payment Method</label>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('creditCard')}
                      className={`flex items-center px-4 py-2 rounded-xl border-2 transition-colors ${paymentMethod === 'creditCard' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-700 text-gray-300 border-gray-600'}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M4 4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm1 5h10a1 1 0 010 2H5a1 1 0 010-2z" />
                      </svg>
                      Credit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex items-center px-4 py-2 rounded-xl border-2 transition-colors ${paymentMethod === 'upi' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-700 text-gray-300 border-gray-600'}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 mr-2">
                          <path d="M18.89 7.72c-.85-.43-1.8-.66-2.8-.66-3.88 0-7.04 3.16-7.04 7.04s3.16 7.04 7.04 7.04c1.02 0 2-.23 2.87-.67l-2.43-2.43c-.45.45-1.07.67-1.74.67-1.39 0-2.52-1.13-2.52-2.52s1.13-2.52 2.52-2.52c.68 0 1.3.22 1.74.67l2.43-2.42zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.04 15.65c-2.02 0-3.65-1.63-3.65-3.65s1.63-3.65 3.65-3.65 3.65 1.63 3.65 3.65-1.63 3.65-3.65 3.65zm3.6-5.8c-1.11-1.1-2.49-1.72-3.87-1.72-2.02 0-3.65 1.63-3.65 3.65s1.63 3.65 3.65 3.65 3.65-1.63 3.65-3.65v-1.93c0-.44-.36-.8-.8-.8s-.8.36-.8.8v1.93c-1.11 0-2.02.91-2.02 2.02s.91 2.02 2.02 2.02c.76 0 1.44-.39 1.83-.99l.24.23c-.53.7-1.28 1.13-2.12 1.13-1.82 0-3.3-1.48-3.3-3.3s1.48-3.3 3.3-3.3c.76 0 1.44.25 2.02.69l-.31.32zm-3.65 2.75c-1.39 0-2.52-1.13-2.52-2.52s1.13-2.52 2.52-2.52 2.52 1.13 2.52 2.52-1.13 2.52-2.52 2.52z"/>
                      </svg>
                      UPI
                    </button>
                  </div>
                </div>

                {/* Conditional Payment Details */}
                {paymentMethod === 'creditCard' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="card">Card Number</label>
                      <input type="text" id="card" value={cardNumber} onChange={(e) => {setCardNumber(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="XXXX XXXX XXXX XXXX" required />
                      {formErrors.cardNumber && <span className="text-red-400 text-sm">{formErrors.cardNumber}</span>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="expiry">Expiry</label>
                        <input type="text" id="expiry" value={expiry} onChange={(e) => {setExpiry(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="MM/YY" required />
                        {formErrors.expiry && <span className="text-red-400 text-sm">{formErrors.expiry}</span>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1" htmlFor="cvc">CVC</label>
                        <input type="text" id="cvc" value={cvc} onChange={(e) => {setCvc(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="CVC" required />
                        {formErrors.cvc && <span className="text-red-400 text-sm">{formErrors.cvc}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1" htmlFor="upiId">UPI ID</label>
                      <input type="text" id="upiId" value={upiId} onChange={(e) => {setUpiId(e.target.value);validateForm();}} onBlur={validateForm} className="w-full px-4 py-2 rounded-xl bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="username@bank" required />
                      {formErrors.upiId && <span className="text-red-400 text-sm">{formErrors.upiId}</span>}
                    </div>
                  </div>
                )}
                
                {/* The wrapper div for the disabled button message */}
                <div onClick={() => !isFormValid() && setMessage('Please fill in all fields with the correct format.')}>
                  <button
                    type="submit"
                    disabled={isLoading || upiPaymentStatus === 'pending' || !isFormValid()}
                    className="w-full px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors duration-300 disabled:bg-blue-400"
                  >
                    {isLoading ? 'Processing...' : `Pay ${currencySymbols[selectedCurrency]}${convertPrice(selectedPlan?.price)}`}
                  </button>
                </div>
              </form>
            </div>
          </div>
        );
      case steps.CONFIRMATION:
        return (
          <div className="w-full">
            <div className="text-center space-y-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-green-500 animate-pulse" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <h2 className="text-3xl font-bold">Success!</h2>
              <p className="text-lg text-gray-300">Your new virtual number has been activated:</p>
              <p className="text-lg text-gray-300">Enjoy your new number and plan!</p>
              <p className="text-4xl font-extrabold text-blue-500 font-mono">{selectedNumber}</p>
              <p className="text-sm text-gray-400">You will receive an email confirmation shortly.</p>
              <button
                onClick={() => {
                  
                  setCurrentStep(steps.SELECT_NUMBER_FLOW);
                  setSelectedCountry(null);
                  setSelectedNumber(null);
                  setSelectedPlan(null);
                  setMessage('');
                  setUpiPaymentStatus('idle');
                }}
                className="mt-8 px-6 py-3 bg-gray-700 text-gray-100 font-semibold rounded-xl hover:bg-gray-600 transition-colors"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getStepStatus = (stepName) => {
    const stepOrder = Object.values(steps);
    const currentStepIndex = stepOrder.indexOf(currentStep);
    const stepIndex = stepOrder.indexOf(stepName);

    if (stepIndex === currentStepIndex) {
      return 'current';
    } else if (stepIndex < currentStepIndex) {
      return 'completed';
    } else {
      return 'upcoming';
    }
  };

  const getStepIcon = (status) => {
    switch (status) {
      case 'completed':
        return <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>;
      case 'current':
        return <div className="h-3 w-3 bg-blue-500 rounded-full"></div>;
      case 'upcoming':
      default:
        return <div className="h-3 w-3 bg-gray-500 rounded-full"></div>;
    }
  };

  return (
    <div className="w-full h-screen flex flex-col bg-gray-900 text-white font-inter overflow-x-hidden">
      {/* App Bar */}
      <div className="flex flex-col">
        <div className="flex items-center justify-between px-4 py-4 md:px-8 bg-gray-950 shadow-lg border-b border-gray-800">
          <div className="flex items-baseline space-x-4">
            <div className="text-3xl font-bold text-blue-500">cooee</div>
            <span className="hidden md:block text-sm text-gray-400">Your next number. Made simple</span>
          </div>
          <a href="#" className="text-white font-semibold hover:text-gray-300 transition-colors pr-4">Sign up</a>
        </div>
        {/* Progress Bar */}
        <div className="h-1 bg-gray-700">
          <div
            className="h-full bg-blue-500 transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        <aside className="hidden md:flex flex-col w-96 flex-shrink-0 bg-gray-800 p-8 pt-12">
          <h2 className="text-xl font-semibold mb-4">Start your journey</h2>
          <p className="text-sm text-gray-400 mb-8">In 4 easy steps</p>
          <ul className="space-y-6">
            <li className="flex items-center">
              <div className={`flex items-center justify-center p-1 rounded-full ${getStepStatus(steps.SELECT_NUMBER_FLOW) === 'current' ? 'bg-blue-500/20 ring-2 ring-blue-500' : ''}`}>
                {getStepIcon(getStepStatus(steps.SELECT_NUMBER_FLOW))}
              </div>
              <div className="ml-4 flex-1">
                <p className={`text-sm ${getStepStatus(steps.SELECT_NUMBER_FLOW) === 'current' ? 'font-semibold text-white' : 'text-gray-400'}`}>Step 1</p>
                <p className={`text-sm ${getStepStatus(steps.SELECT_NUMBER_FLOW) === 'current' ? 'text-white' : 'text-gray-300'}`}>Select country & number</p>
              </div>
            </li>
            <li className="flex items-center">
              <div className={`flex items-center justify-center p-1 rounded-full ${getStepStatus(steps.PLAN_SELECTION) === 'current' ? 'bg-blue-500/20 ring-2 ring-blue-500' : ''}`}>
                {getStepIcon(getStepStatus(steps.PLAN_SELECTION))}
              </div>
              <div className="ml-4 flex-1">
                <p className={`text-sm ${getStepStatus(steps.PLAN_SELECTION) === 'current' ? 'font-semibold text-white' : 'text-gray-400'}`}>Step 2</p>
                <p className={`text-sm ${getStepStatus(steps.PLAN_SELECTION) === 'current' ? 'text-white' : 'text-gray-300'}`}>Select a plan</p>
              </div>
            </li>
            <li className="flex items-center">
              <div className={`flex items-center justify-center p-1 rounded-full ${getStepStatus(steps.REGISTER_ACCOUNT) === 'current' ? 'bg-blue-500/20 ring-2 ring-blue-500' : ''}`}>
                {getStepIcon(getStepStatus(steps.REGISTER_ACCOUNT))}
              </div>
              <div className="ml-4 flex-1">
                <p className={`text-sm ${getStepStatus(steps.REGISTER_ACCOUNT) === 'current' ? 'font-semibold text-white' : 'text-gray-400'}`}>Step 3</p>
                <p className={`text-sm ${getStepStatus(steps.REGISTER_ACCOUNT) === 'current' ? 'text-white' : 'text-gray-300'}`}>Register your account</p>
              </div>
            </li>
            <li className="flex items-center">
              <div className={`flex items-center justify-center p-1 rounded-full ${getStepStatus(steps.CONFIRMATION) === 'current' ? 'bg-blue-500/20 ring-2 ring-blue-500' : ''}`}>
                {getStepIcon(getStepStatus(steps.CONFIRMATION))}
              </div>
              <div className="ml-4 flex-1">
                <p className={`text-sm ${getStepStatus(steps.CONFIRMATION) === 'current' ? 'font-semibold text-white' : 'text-gray-400'}`}>Step 4</p>
                <p className={`text-sm ${getStepStatus(steps.CONFIRMATION) === 'current' ? 'text-white' : 'text-gray-300'}`}>Make Payment</p>
              </div>
            </li>
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className="w-[980px] overflow-auto min-w-0 p-4 md:p-8">
          {/* Dark Mode Toggle */}
          <div className="flex justify-end mb-8 relative">
          </div>

          <div className="w-full">
            <Transition
              items={currentStep}
              from={{ opacity: 0, transform: 'translate3d(100%,0,0)' }}
              enter={{ opacity: 1, transform: 'translate3d(0%,0,0)' }}
              leave={{ opacity: 0, transform: 'translate3d(-50%,0,0)', position: 'absolute' }}
            >
              {({ opacity, transform }) => (
                <animated.div
                  style={{ opacity, transform }}
                  className="w-full"
                >
                  {renderStepContent()}
                </animated.div>
              )}
            </Transition>
          </div>

          {/* Message Box */}
          {message && (
            <div className={`fixed bottom-4 right-4 text-white p-4 rounded-xl shadow-lg transition-transform duration-300 transform scale-100
              ${message.includes("Available") ? 'bg-green-600' : 'bg-red-500'}`}>
              {message}
            </div>
          )}

          {/* UPI Timer Modal */}
          {upiPaymentStatus === 'pending' && (
            <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4">
              <div className="bg-gray-800 p-8 rounded-xl shadow-2xl text-center max-w-sm w-full">
                <button onClick={() => setUpiPaymentStatus('failed')} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="flex justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.89 7.72c-.85-.43-1.8-.66-2.8-.66-3.88 0-7.04 3.16-7.04 7.04s3.16 7.04 7.04 7.04c1.02 0 2-.23 2.87-.67l-2.43-2.43c-.45.45-1.07.67-1.74.67-1.39 0-2.52-1.13-2.52-2.52s1.13-2.52 2.52-2.52c.68 0 1.3.22 1.74.67l2.43-2.42zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.04 15.65c-2.02 0-3.65-1.63-3.65-3.65s1.63-3.65 3.65-3.65 3.65 1.63 3.65 3.65-1.63 3.65-3.65 3.65zm3.6-5.8c-1.11-1.1-2.49-1.72-3.87-1.72-2.02 0-3.65 1.63-3.65 3.65s1.63 3.65 3.65 3.65 3.65-1.63 3.65-3.65v-1.93c0-.44-.36-.8-.8-.8s-.8.36-.8.8v1.93c-1.11 0-2.02.91-2.02 2.02s.91 2.02 2.02 2.02c.76 0 1.44-.39 1.83-.99l.24.23c-.53.7-1.28 1.13-2.12 1.13-1.82 0-3.3-1.48-3.3-3.3s1.48-3.3 3.3-3.3c.76 0 1.44.25 2.02.69l-.31.32zm-3.65 2.75c-1.39 0-2.52-1.13-2.52-2.52s1.13-2.52 2.52-2.52 2.52 1.13 2.52 2.52-1.13 2.52-2.52 2.52z"/>
                      </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Complete Payment</h3>
                <p className="text-gray-400">Request sent. Please complete the payment on your UPI app within:</p>
                <div className="flex justify-center items-center my-6">
                  <svg className="h-24 w-24 text-blue-500" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" stroke="#4a5568" strokeWidth="8" fill="none"/>
                    <path
                      stroke="#3b82f6"
                      strokeWidth="8"
                      fill="none"
                      d="M 50 50 L 50 5 a 45 45 0 0 1 0 90 a 45 45 0 0 1 0 -90 z"
                      transform={`rotate(${360 * (1 - upiTimer / 600)} 50 50)`}
                      style={{ strokeDasharray: 283, strokeDashoffset: 283 * (1 - upiTimer / 600) }}
                    />
                    <text x="50" y="50" textAnchor="middle" dy="0.3em" className="text-2xl font-bold text-white">
                      {formatTime(upiTimer)}
                    </text>
                  </svg>
                </div>
                <p className="text-sm text-gray-500">Don't close this window.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
