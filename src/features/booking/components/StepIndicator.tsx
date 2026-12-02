interface StepIndicatorProps {
  progress: number // 0 to 1
}

export function StepIndicator({ progress }: StepIndicatorProps) {
  return (
    <div className="h-1 w-full bg-surface-sunken" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
      <div
        className="h-full bg-accent transition-all duration-300 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
