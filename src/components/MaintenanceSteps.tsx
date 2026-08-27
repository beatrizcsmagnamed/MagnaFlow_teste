import { maintenanceSteps, MaintenanceStatus } from "@/data/mockData";
import { Check } from "lucide-react";

interface Props {
  currentStep: MaintenanceStatus;
}

const MaintenanceSteps = ({ currentStep }: Props) => {
  const currentIndex = maintenanceSteps.findIndex(s => s.key === currentStep);

  return (
    <div className="flex items-center gap-1 w-full">
      {maintenanceSteps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.key} className="flex-1 flex flex-col items-center gap-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
              isCompleted ? 'bg-success text-success-foreground' :
              isCurrent ? 'bg-primary text-primary-foreground ring-2 ring-primary/30' :
              'bg-muted text-muted-foreground'
            }`}>
              {isCompleted ? <Check className="w-3.5 h-3.5" /> : index + 1}
            </div>
            <span className={`text-[10px] text-center leading-tight ${isCurrent ? 'text-primary font-semibold' : 'text-muted-foreground'}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default MaintenanceSteps;
