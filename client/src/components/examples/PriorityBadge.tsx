import PriorityBadge from '../PriorityBadge'

export default function PriorityBadgeExample() {
  return (
    <div className="flex gap-4 p-8">
      <PriorityBadge priority="High" />
      <PriorityBadge priority="Medium" />
      <PriorityBadge priority="Low" />
    </div>
  )
}
