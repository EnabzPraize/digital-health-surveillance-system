import React from 'react';
import { HeartPulse, ShieldCheck, AlertTriangle } from 'lucide-react';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';

const HEALTH_TIPS = [
  {
    disease: 'Cholera',
    prevention: [
      'Drink only safe, boiled, or properly treated water.',
      'Wash hands thoroughly with soap and clean water before eating and after using the toilet.',
      'Eat food that is freshly cooked and served hot; wash fruits and vegetables with safe water.',
      'Use proper sanitation facilities and dispose of waste safely.',
    ],
    seekCareIf: [
      'You experience sudden, severe watery diarrhea or frequent vomiting.',
      'You notice signs of dehydration such as extreme thirst, dry mouth, dizziness, or little to no urination.',
    ],
  },
  {
    disease: 'Malaria',
    prevention: [
      'Sleep under an insecticide-treated mosquito net every night.',
      'Use mosquito repellents and wear long-sleeved clothing during evening and night hours.',
      'Eliminate standing water around your home where mosquitoes can breed.',
      'Keep window and door screens closed or in good repair.',
    ],
    seekCareIf: [
      'You develop a high fever, chills, sweats, or severe headache.',
      'You experience persistent vomiting, confusion, extreme weakness, or difficulty breathing.',
    ],
  },
  {
    disease: 'Typhoid',
    prevention: [
      'Drink boiled, bottled, or treated water and avoid ice made from unknown water sources.',
      'Wash hands with soap and water before preparing or eating food.',
      'Avoid raw or undercooked foods and street food handled without proper hygiene.',
      'Get vaccinated if recommended by a healthcare provider.',
    ],
    seekCareIf: [
      'You have a sustained fever that rises gradually over several days.',
      'You develop severe abdominal pain, persistent weakness, or prolonged loss of appetite.',
    ],
  },
  {
    disease: 'COVID-19',
    prevention: [
      'Stay up to date with recommended COVID-19 vaccinations.',
      'Wash or sanitize your hands frequently and avoid touching your face with unwashed hands.',
      'Improve indoor ventilation and wear a well-fitting mask in crowded or poorly ventilated spaces.',
      'Stay home and limit contact with others if you feel unwell.',
    ],
    seekCareIf: [
      'You experience difficulty breathing, shortness of breath, or persistent chest pain.',
      'You notice new confusion, inability to stay awake, or pale/bluish lips or skin.',
    ],
  },
  {
    disease: 'Meningitis',
    prevention: [
      'Keep up to date with recommended meningitis vaccinations.',
      'Avoid close contact with people who are visibly ill with respiratory symptoms.',
      'Wash hands regularly and cover your mouth and nose when coughing or sneezing.',
      'Avoid sharing drinks, utensils, or personal items.',
    ],
    seekCareIf: [
      'You develop a sudden high fever, severe headache, and a stiff neck.',
      'You experience sensitivity to light, confusion, drowsiness, or a rash that does not fade under pressure.',
    ],
  },
  {
    disease: 'Lassa fever',
    prevention: [
      'Store grains and other food in tightly sealed, rodent-proof containers.',
      'Keep your home and surroundings clean to discourage rodents from entering.',
      'Avoid direct contact with rodents and never handle them with bare hands.',
      'Avoid contact with blood or body fluids of anyone who may be infected.',
    ],
    seekCareIf: [
      'You have a persistent high fever that does not respond to standard malaria treatment.',
      'You develop sore throat, chest or abdominal pain, facial swelling, or unexplained bleeding.',
    ],
  },
  {
    disease: 'Measles',
    prevention: [
      'Ensure children and unvaccinated adults receive the recommended measles vaccine.',
      'Avoid close contact with anyone who has a fever and rash.',
      'Wash hands frequently and practice good respiratory hygiene.',
    ],
    seekCareIf: [
      'A high fever is accompanied by cough, runny nose, red eyes, and a spreading skin rash.',
      'There are signs of complications such as difficulty breathing, ear pain, or severe dehydration.',
    ],
  },
];

export default function HealthTips() {
  const { currentUser } = useAuth();

  const getInitials = (email) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <DashboardLayout activePath="/health-tips">
      <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6 md:space-y-8">
        {/* Top Bar */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900">Health tips</h1>
            <p className="text-sm text-gray-500 mt-1">
              Practical prevention guidance and warning signs for common infectious diseases
            </p>
          </div>
          <div className="flex items-center space-x-3 bg-white px-3 py-2 md:px-4 md:py-2 rounded-full border border-gray-100 shadow-sm">
            <span className="text-sm font-medium text-gray-700 hidden sm:block">
              {currentUser?.email || 'Public User'}
            </span>
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-sm md:text-base">
              {getInitials(currentUser?.email)}
            </div>
          </div>
        </header>

        {/* Disease Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {HEALTH_TIPS.map((tip) => (
            <div
              key={tip.disease}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 md:p-6 flex flex-col space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 border border-green-100">
                  <HeartPulse className="w-5 h-5 text-green-600" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">{tip.disease}</h2>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-green-700 mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Prevention</span>
                </div>
                <ul className="space-y-2">
                  {tip.prevention.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 mr-2.5 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm font-semibold text-red-700 mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Seek care if</span>
                </div>
                <ul className="space-y-2">
                  {tip.seekCareIf.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 mr-2.5 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
