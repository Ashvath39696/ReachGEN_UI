import JSONViewer from '../JSONViewer'

export default function JSONViewerExample() {
  const sampleData = {
    product: "Enterprise SaaS Platform",
    features: ["Authentication", "Analytics", "API Integration"],
    metadata: {
      version: "2.0",
      release_date: "2024-01-15"
    }
  };

  return (
    <div className="p-8">
      <JSONViewer data={sampleData} label="View Sample Data" />
    </div>
  )
}
