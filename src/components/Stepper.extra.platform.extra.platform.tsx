import React from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepChange }) => {
  return (
    <div className="">
      <div className="flex justify-between mb-4">
        {steps.map((step, index) => (
          <button
            key={index}
            className={`px-4 py-2 text-sm font-medium ${index === currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200'} rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
            onClick={() => onStepChange(index)}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            {step.title}
          </button>
        ))}
      </div>
      <div>{steps[currentStep].content}</div>
    </div>
  );
};

export default Stepper;
