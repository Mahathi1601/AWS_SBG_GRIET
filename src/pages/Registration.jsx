import { PageHero } from '../components/ui/PageHero.jsx';

function Field({ label, name, placeholder, required = true, type = 'text', pattern, autoComplete }) {
  return (
    <label className="registration-field">
      <span>{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        pattern={pattern}
        autoComplete={autoComplete}
        required={required}
      />
    </label>
  );
}

function Select({ label, name, options }) {
  return (
    <label className="registration-field">
      <span>{label}</span>
      <select name={name} required>
        <option value="">Select {label.toLowerCase()}</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Progress({ step }) {
  return (
    <ol className="registration-progress" aria-label="Registration progress">
      {[1, 2, 3].map(value => (
        <li key={value} className={value === step ? 'is-current' : value < step ? 'is-complete' : ''}>
          <span>{value}</span>
          <small>Section {value}</small>
        </li>
      ))}
    </ol>
  );
}

function HiddenDetails({ values }) {
  const excluded = new Set(['step', 'section', 'paymentDone', 'submitted']);
  return Object.entries(values)
    .filter(([name, value]) => !excluded.has(name) && value !== undefined && value !== '')
    .map(([name, value]) => (
      <input key={name} type="hidden" name={name} value={value} />
    ));
}

export default function Registration({ urls, registrationQuery = {} }) {
  const step = Number(registrationQuery.step) || 1;
  const submitted = registrationQuery.submitted === '1';
  const values = registrationQuery;
  const action = urls.href('/register/cloud-verse/');

  return (
    <div className="registration-page">
      <PageHero
        className="registration-intro"
        title="Cloud Verse"
        accent="Registration"
        description="Complete all three sections to register for the AWS Amplify and AWS Bedrock workshop."
      />
      <div className="container registration-content">
        {submitted && <div className="registration-success" role="status">Registration submitted successfully.</div>}
        <div className="registration-form">
          <Progress step={step} />
          {step === 1 && (
            <form method="post" action={action}>
              <input type="hidden" name="section" value="1" />
              <div className="registration-form-heading">
                <p className="registration-eyebrow">Section 1 of 3</p>
                <h2>Registration Details</h2>
                <p>January 19–20, 2027 · AWS Amplify and AWS Bedrock</p>
              </div>
              <div className="registration-grid">
                <Field label="Full Name" name="fullName" placeholder="Enter your full name" autoComplete="name" />
                <Field label="Roll Number (Ex: 24241A05XX)" name="rollNumber" placeholder="Ex: 24241A05XX" />
                <Field label="Phone Number (Ex: 9876543210)" name="phoneNumber" placeholder="9876543210" type="tel" pattern="[0-9]{10}" autoComplete="tel" />
                <Select label="Year" name="year" options={['1st Year', '2nd Year', '3rd Year', '4th Year']} />
                <Select label="Branch" name="branch" options={['CSE', 'CE', 'AIML', 'CSBS', 'CSD', 'EEE', 'ECE', 'ME']} />
                <Field label="Section" name="sectionName" placeholder="Ex: A" />
              </div>
              <fieldset className="registration-choice">
                <legend>Registering as</legend>
                <label><input type="radio" name="registrationType" value="Single" required /><span>Single</span></label>
                <label><input type="radio" name="registrationType" value="Team" required /><span>Team</span></label>
              </fieldset>
              <button className="registration-submit" type="submit">Continue</button>
            </form>
          )}

          {step === 2 && (
            <form method="post" action={action}>
              <input type="hidden" name="section" value="2" />
              <HiddenDetails values={values} />
              <div className="registration-form-heading">
                <p className="registration-eyebrow">Section 2 of 3</p>
                <h2>{values.registrationType === 'Team' ? 'Team Registration' : 'Single Registration'}</h2>
                <p>{values.registrationType === 'Team'
                  ? 'Complete the team payment of ₹500.'
                  : 'Complete the payment of ₹150.'}</p>
              </div>
              {values.registrationType === 'Team' && (
                <div className="registration-grid">
                  {[2, 3, 4].map(member => (
                    <div className="registration-team-member" key={member}>
                      <h3>Team Member {member}</h3>
                      <Field label={`Name of Team Member ${member}`} name={`member${member}Name`} placeholder="Full name" />
                      <Field label={`Roll No of Team Member ${member}`} name={`member${member}RollNumber`} placeholder="Roll number" />
                      <Field label={`Year, Branch and Section of Team Member ${member}`} name={`member${member}YearBranchSection`} placeholder="Ex: II-AIML-A" />
                    </div>
                  ))}
                </div>
              )}
              <div className="registration-payment-card">
                <img
                  src={urls.href(values.registrationType === 'Team'
                    ? '/images/cloud-verse-team-qr.png'
                    : '/images/cloud-verse-single-qr.png')}
                  alt={`QR code for the ${values.registrationType === 'Team' ? '₹500 team' : '₹150 single'} registration payment`}
                />
                <div>
                  <strong>Complete the Payment — {values.registrationType === 'Team' ? '₹500' : '₹150'}</strong>
                  <p>Scan the QR code to pay, then confirm below.</p>
                </div>
              </div>
              <fieldset className="registration-choice">
                <legend>Is payment done?</legend>
                <label><input type="radio" name="paymentDone" value="Yes" required /><span>Yes</span></label>
                <label><input type="radio" name="paymentDone" value="No" required /><span>No</span></label>
              </fieldset>
              <button className="registration-submit" type="submit">Continue</button>
            </form>
          )}

          {step === 3 && (
            <form method="post" action={action} encType="multipart/form-data">
              <input type="hidden" name="section" value="3" />
              <HiddenDetails values={values} />
              <div className="registration-form-heading">
                <p className="registration-eyebrow">Section 3 of 3</p>
                <h2>Payment Confirmation &amp; Community</h2>
                <p>Upload proof of payment and confirm your WhatsApp community status.</p>
              </div>
              <label className="registration-field">
                <span>Upload Payment Screenshot</span>
                <input name="paymentScreenshot" type="file" accept="image/*" required />
              </label>
              <fieldset className="registration-choice">
                <legend>Payment Done?</legend>
                <label><input type="radio" name="paymentDone" value="Yes" required /><span>Yes</span></label>
                <label><input type="radio" name="paymentDone" value="No" required /><span>No</span></label>
              </fieldset>
              <fieldset className="registration-choice">
                <legend>Have you joined the WhatsApp group?</legend>
                <a className="registration-whatsapp" href="https://chat.whatsapp.com/KA5DPRHFfwR8R3gV4sKbut?s=sw&p=i&iam=2" target="_blank" rel="noreferrer">
                  Click here to join WhatsApp
                </a>
                <label><input type="radio" name="whatsappJoined" value="Yes" required /><span>Yes</span></label>
                <label><input type="radio" name="whatsappJoined" value="No" required /><span>No</span></label>
              </fieldset>
              <button className="registration-submit" type="submit">Submit Registration</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
