import random

SNIPPETS = {
    "registration_fee": [
        "Pay a refundable registration fee of Rs {a} to confirm your seat.",
        "A security deposit of Rs {a} is required before joining.",
        "Candidates must pay Rs {a} as training charges, returned after one month.",
        "Deposit Rs {a} for your ID card and kit to complete onboarding.",
        "A processing fee of Rs {a} must be paid by UPI before the offer letter.",
        "Selected candidates need to transfer Rs {a} as a joining amount.",
    ],
    "sensitive_data": [
        "Send a copy of your Aadhaar card and PAN card to complete verification.",
        "Share your bank account details and ATM card number for salary setup.",
        "Mail your passport scan and Aadhar number along with your resume.",
        "For registration, share the OTP you receive on your phone.",
        "Upload your PAN, Aadhaar and a cancelled cheque on the form.",
        "Please send your debit card photo and bank passbook for payroll.",
    ],
    "urgency_pressure": [
        "Urgent hiring, apply today as only 10 seats are left!",
        "Hurry up, limited seats and the last date is today.",
        "Immediate joining required, the offer closes in 24 hours.",
        "Apply now before the vacancies get filled, only a few seats remain.",
        "Last chance to register today, do not miss this opportunity!",
        "Respond within 2 hours to secure your position.",
    ],
    "hiring_process": [
        "No interview needed, direct selection on WhatsApp.",
        "Contact our HR only on WhatsApp or Telegram to proceed.",
        "Get your offer letter on the same day without any interview.",
        "Selection is done through a chat on Telegram, no calls or meetings.",
        "Send a message on WhatsApp and you will be selected instantly.",
        "No test and no interview, you will receive the joining letter today.",
    ],
    "unrealistic_promises": [
        "100% job guarantee after completing our program.",
        "No experience or skills needed, anyone can earn easily from home.",
        "Guaranteed placement with a high package, no qualification required.",
        "Earn easy money just by typing for 2 hours a day.",
        "Become rich in 3 months with this simple work from home job.",
        "Assured permanent job and bonus for every candidate.",
    ],
    "salary_realism": [
        "Earn Rs {s} per week working from home.",
        "Freshers get a salary of Rs {s} per day with no experience.",
        "Monthly income of Rs {m} guaranteed for beginners.",
        "Get paid Rs {s} for every hour you work, no skills needed.",
        "Earn up to Rs {m} per month on day one as a fresher.",
        "Starting package of Rs {m} per month for trainees with no experience.",
    ],
}
PARAMS = list(SNIPPETS.keys())


def fill(snippet):
    return snippet.format(
        a=random.choice([499, 999, 1500, 2000, 2500, 5000]),
        s=random.choice([20000, 30000, 50000, 75000, 100000]),
        m=random.choice([100000, 150000, 200000, 300000]),
    )


EXTRA = {
    "registration_fee": [
        "Registration charges of Rs {a} are payable before the interview.",
        "Pay Rs {a} to book your slot.",
        "A one time enrollment fee of Rs {a} is mandatory for all applicants.",
        "Kindly submit Rs {a} as document verification charges.",
        "Your offer will be released after payment of Rs {a}.",
        "Laptop will be provided after a refundable deposit of Rs {a}.",
        "Candidates have to bear a certification fee of Rs {a}.",
        "Send Rs {a} on our UPI ID to activate your application.",
    ],
    "sensitive_data": [
        "Submit your Aadhaar number to register.",
        "We need your PAN card copy before the interview.",
        "Share the OTP sent to your mobile to verify your profile.",
        "Provide your bank account number and IFSC code to apply.",
        "Enter your debit card details to complete the form.",
        "Send photos of your Aadhaar card on WhatsApp.",
        "Applicants must share net banking details for verification.",
        "Attach your passport and bank statement with the application.",
    ],
    "urgency_pressure": [
        "Apply today!",
        "Hurry, only 5 seats left.",
        "This offer expires tonight.",
        "Urgent requirement, join immediately.",
        "Register now or lose your chance.",
        "Vacancies are filling fast, act now.",
        "Only today, last few openings available.",
        "Confirm within one hour or your seat will be given to others.",
    ],
    "hiring_process": [
        "Direct joining without interview.",
        "You are already selected, just reply on WhatsApp.",
        "Hiring is done only through Telegram.",
        "No resume or interview required for this job.",
        "Message our HR on WhatsApp to get the offer letter.",
        "Instant selection, no screening process.",
        "Interview will be taken only by text chat on Telegram.",
        "Your appointment letter will be sent without any test.",
    ],
    "unrealistic_promises": [
        "100% placement guaranteed.",
        "Guaranteed job for everyone who applies.",
        "Earn money easily with no work experience.",
        "Anyone can become a millionaire with this opportunity.",
        "Just copy and paste for one hour and earn big.",
        "We assure a permanent government job.",
        "No skills required, guaranteed income from your mobile.",
        "Get rich quickly by liking videos online.",
    ],
    "salary_realism": [
        "Salary Rs {m} per month for freshers.",
        "Earn Rs {s} daily from your mobile.",
        "Make Rs {s} per week with part time typing.",
        "Interns will receive a stipend of Rs {m} per month.",
        "Income up to Rs {s} per day.",
        "Data entry job paying Rs {m} monthly.",
        "Get Rs {s} for just 2 hours of work.",
        "Students can earn Rs {m} every month part time.",
    ],
}

for name, lines in EXTRA.items():
    SNIPPETS[name] += lines


NORMAL = [
    "The stipend for this internship is Rs {n} per month.",
    "Salary: Rs {n} per month based on experience.",
    "We offer a monthly stipend of Rs {n}.",
    "Selected interns will be paid Rs {n} monthly.",
    "The CTC for this role is Rs {n} per month.",
    "Compensation is Rs {n} per month plus health insurance.",
    "Candidates will go through a written test and an interview.",
    "There will be two rounds of technical interviews.",
    "No application fee is charged at any stage.",
    "Please apply with your resume on our careers page.",
    "Applications close at the end of this month.",
    "Freshers with good Python skills can apply.",
]


def hard_normal():
    return [line.format(n=random.choice([8000, 12000, 15000, 20000, 25000, 35000, 45000]))
            for line in NORMAL for _ in range(15)]