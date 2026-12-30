import { Button } from "../ui/Button";
import { Card, CardHeader } from "../ui/Card";
import { CheckIcon } from "../ui/Icons";

export function SuggestedStepsCard({ steps = [], onRequestExtension }) {
  return (
    <Card>
      <CardHeader title="Suggested next steps" />

      {steps.length === 0 ? (
        <p className="py-2 text-xs text-slate-500">
          No action items at this time.
        </p>
      ) : (
        <ul className="space-y-3">
          {steps.map((step, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#14234B]" />
              <span className="text-xs leading-relaxed text-slate-700">
                {step}
              </span>
            </li>
          ))}
        </ul>
      )}

      <Button
        variant="secondary"
        onClick={onRequestExtension}
        className="mt-5 w-full"
      >
        Request an extension
      </Button>
    </Card>
  );
}
