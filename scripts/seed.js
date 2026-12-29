import { readFileSync } from 'fs';
import { resolve } from 'path';
import admin from 'firebase-admin';

const serviceAccountPath = resolve('./serviceAccountKey.json');
const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
const auth = admin.auth();

const DEMO_WORKER_EMAIL = 'demo-worker@healthwatch.ng';

const LOCATIONS = [
  { state: 'Lagos', lga: 'Ikeja', facility: 'Lagos General Hospital' },
  { state: 'Lagos', lga: 'Surulere', facility: 'Surulere Community Health Centre' },
  { state: 'Kano', lga: 'Nassarawa', facility: 'Kano Specialist Clinic' },
  { state: 'Kano', lga: 'Dala', facility: 'Dala Primary Health Facility' },
  { state: 'Taraba', lga: 'Jalingo', facility: 'Taraba State Specialist Hospital' },
  { state: 'Rivers', lga: 'Port Harcourt', facility: 'Rivers Central Medical Centre' },
  { state: 'Abuja (FCT)', lga: 'Wuse', facility: 'Wuse District Hospital' },
  { state: 'Oyo', lga: 'Ibadan North', facility: 'Ibadan North Health Post' },
  { state: 'Kaduna', lga: 'Chikun', facility: 'Kaduna Regional Clinic' },
  { state: 'Kebbi', lga: 'Birnin Kebbi', facility: 'Kebbi General Hospital' },
  { state: 'Borno', lga: 'Maiduguri', facility: 'Maiduguri Teaching Clinic' },
  { state: 'Edo', lga: 'Oredo', facility: 'Benin Central Health Centre' },
];

const DISEASES = [
  { type: 'Cholera', symptoms: 'Acute watery diarrhea, dehydration, vomiting' },
  { type: 'Malaria', symptoms: 'High fever, chills, headache, body aches' },
  { type: 'Typhoid', symptoms: 'Prolonged fever, abdominal pain, weakness' },
  { type: 'Measles', symptoms: 'High fever, cough, red eyes, spreading skin rash' },
  { type: 'Meningitis', symptoms: 'Sudden fever, severe headache, neck stiffness' },
  { type: 'Lassa fever', symptoms: 'Persistent fever, sore throat, abdominal pain' },
];

const SEVERITIES = ['Mild', 'Moderate', 'Severe'];
const GENDERS = ['Male', 'Female'];
const DIAGNOSES = ['Confirmed', 'Suspected'];

function pickStatus(index) {
  if (index % 10 === 0) return 'flagged';
  if (index % 5 === 0) return 'pending';
  return 'verified';
}

function toYMD(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function seed() {
  try {
    const workerRecord = await auth.getUserByEmail(DEMO_WORKER_EMAIL);
    const workerUid = workerRecord.uid;
    console.log(`Found demo worker UID: ${workerUid}`);

    const now = new Date();
    const casesBatch = db.batch();

    for (let i = 1; i <= 60; i++) {
      const padded = String(i).padStart(4, '0');
      const patientId = `DEMO-${padded}`;
      const docId = `demo-case-${padded}`;
      const daysAgo = Math.floor(((i - 1) / 60) * 30);
      const caseDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
      const dateReported = toYMD(caseDate);

      const loc = LOCATIONS[(i - 1) % LOCATIONS.length];
      const disease = DISEASES[(i - 1) % DISEASES.length];
      const severity = SEVERITIES[(i - 1) % SEVERITIES.length];
      const gender = GENDERS[(i - 1) % GENDERS.length];
      const diagnosis = DIAGNOSES[(i - 1) % DIAGNOSES.length];
      const status = pickStatus(i);
      const age = 18 + ((i * 7) % 55);

      const docRef = db.collection('cases').doc(docId);
      casesBatch.set(docRef, {
        patientId,
        age,
        gender,
        state: loc.state,
        lga: loc.lga,
        facilityName: loc.facility,
        diseaseType: disease.type,
        symptoms: disease.symptoms,
        diagnosis,
        severity,
        dateReported,
        notes: 'Synthetic surveillance record for demonstration.',
        reportedBy: workerUid,
        reportedByEmail: DEMO_WORKER_EMAIL,
        status,
        createdAt: admin.firestore.Timestamp.fromDate(caseDate),
      });
    }

    await casesBatch.commit();
    console.log('Seeded 60 synthetic cases (idempotent).');

    const alertsData = [
      {
        id: 'demo-alert-01',
        disease: 'Cholera',
        location: 'Taraba',
        severity: 'High',
        status: 'active',
        cases: 10,
        description: 'Elevated cholera activity reported across Jalingo facilities. Boil or treat drinking water.',
        daysAgo: 2,
      },
      {
        id: 'demo-alert-02',
        disease: 'Malaria',
        location: 'Lagos',
        severity: 'Moderate',
        status: 'active',
        cases: 10,
        description: 'Seasonal increase in malaria cases in Ikeja and Surulere. Use insecticide-treated nets.',
        daysAgo: 4,
      },
      {
        id: 'demo-alert-03',
        disease: 'Typhoid',
        location: 'Kano',
        severity: 'Moderate',
        status: 'active',
        cases: 10,
        description: 'Cluster of typhoid cases under monitoring in Nassarawa and Dala LGAs.',
        daysAgo: 6,
      },
      {
        id: 'demo-alert-04',
        disease: 'Meningitis',
        location: 'Kebbi',
        severity: 'High',
        status: 'active',
        cases: 10,
        description: 'Active meningitis surveillance in Birnin Kebbi. Seek immediate care for fever and neck stiffness.',
        daysAgo: 8,
      },
      {
        id: 'demo-alert-05',
        disease: 'Measles',
        location: 'Rivers',
        severity: 'Moderate',
        status: 'resolved',
        cases: 10,
        description: 'Targeted vaccination response completed in Port Harcourt; case trend has stabilized.',
        daysAgo: 18,
      },
      {
        id: 'demo-alert-06',
        disease: 'Lassa fever',
        location: 'Edo',
        severity: 'Low',
        status: 'resolved',
        cases: 10,
        description: 'Localized Lassa fever cluster contained following contact tracing and public advisory.',
        daysAgo: 24,
      },
    ];

    const alertsBatch = db.batch();
    for (const item of alertsData) {
      const alertDate = new Date(now.getTime() - item.daysAgo * 24 * 60 * 60 * 1000);
      const formattedDate = alertDate.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

      const alertRef = db.collection('alerts').doc(item.id);
      alertsBatch.set(alertRef, {
        disease: item.disease,
        location: item.location,
        severity: item.severity,
        status: item.status,
        cases: item.cases,
        description: item.description,
        date: formattedDate,
        createdBy: workerUid,
        createdAt: admin.firestore.Timestamp.fromDate(alertDate),
      });
    }

    await alertsBatch.commit();
    console.log('Seeded 6 alerts (4 active, 2 resolved, idempotent).');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
