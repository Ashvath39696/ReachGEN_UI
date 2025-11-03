import CompanyCard from '../CompanyCard'

export default function CompanyCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      <CompanyCard
        name="TechCorp Solutions"
        priority="High"
        url="https://techcorp.example.com"
        summary="Leading provider of enterprise AI solutions with a focus on automation and intelligent data processing."
      />
      <CompanyCard
        name="DataFlow Inc"
        priority="Medium"
        url="https://dataflow.example.com"
        summary="Specializes in real-time data analytics and business intelligence platforms."
      />
      <CompanyCard
        name="CloudNine Systems"
        priority="Low"
        url="https://cloudnine.example.com"
        summary="Cloud infrastructure provider offering scalable solutions for modern businesses."
      />
    </div>
  )
}
