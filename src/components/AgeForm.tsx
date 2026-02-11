import { useState, type FormEvent } from 'react';
import './AgeForm.css';
import iconArrow from '../assets/images/icon-arrow.svg';
import { isValidDate } from '../utils';

interface AgeFormProps {
    onCalculate: (day: number, month: number, year: number) => void;
}

interface FormErrors {
    day?: string;
    month?: string;
    year?: string;
    date?: string;
}

const AgeForm = ({ onCalculate }: AgeFormProps) => {
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const newErrors: FormErrors = {};
        const d = parseInt(day);
        const m = parseInt(month);
        const y = parseInt(year);

        if (!day) newErrors.day = 'This field is required';
        else if (isNaN(d) || d < 1 || d > 31) newErrors.day = 'Must be a valid day';

        if (!month) newErrors.month = 'This field is required';
        else if (isNaN(m) || m < 1 || m > 12) newErrors.month = 'Must be a valid month';

        const currentYear = new Date().getFullYear();
        if (!year) newErrors.year = 'This field is required';
        else if (isNaN(y)) newErrors.year = 'Must be a valid year';
        else if (y > currentYear) newErrors.year = 'Must be in the past';

        if (Object.keys(newErrors).length === 0) {
            if (!isValidDate(d, m, y)) {
                newErrors.day = 'Must be a valid date';
                setErrors(newErrors);
                return;
            }
            onCalculate(d, m, y);
        }
        setErrors(newErrors);
    };

    return (
        <form className="age-form" onSubmit={handleSubmit}>
            <div className="inputs-container">
                <div className={`input-group ${errors.day ? 'error' : ''}`}>
                    <label htmlFor="day">DAY</label>
                    <input
                        id="day"
                        type="text"
                        placeholder="DD"
                        value={day}
                        onChange={(e) => setDay(e.target.value)}
                    />
                    {errors.day && <span className="error-message">{errors.day}</span>}
                </div>
                <div className={`input-group ${errors.month ? 'error' : ''}`}>
                    <label htmlFor="month">MONTH</label>
                    <input
                        id="month"
                        type="text"
                        placeholder="MM"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    />
                    {errors.month && <span className="error-message">{errors.month}</span>}
                </div>
                <div className={`input-group ${errors.year ? 'error' : ''}`}>
                    <label htmlFor="year">YEAR</label>
                    <input
                        id="year"
                        type="text"
                        placeholder="YYYY"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    />
                    {errors.year && <span className="error-message">{errors.year}</span>}
                </div>
            </div>
            <div className="button-container">
                <hr />
                <button type="submit" aria-label="Calculate Age">
                    <img src={iconArrow} alt="" />
                </button>
            </div>
        </form>
    );
};

export default AgeForm;
