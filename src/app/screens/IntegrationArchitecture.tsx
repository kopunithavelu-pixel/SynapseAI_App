import { ArrowLeft, CheckCircle, Clock, Database, Zap, Shield } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { emrSystems } from '../../shared/data/mockData';

export function IntegrationArchitecture() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col overflow-hidden">
      
      <div className="px-8 py-4 bg-white border-b border-[#E1E8ED] flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="flex-1 text-center text-[20px] font-semibold pr-8">
          Integration Architecture
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Architecture Diagram */}
          <Card>
            <CardContent>
              <h2 className="text-[18px] font-semibold mb-6">System Architecture</h2>
              <div className="bg-gradient-to-br from-[#F5F7FA] to-white p-8 rounded-xl border-2 border-[#E1E8ED]">
                <div className="space-y-6">
                  <div className="text-center p-6 bg-[#667eea] text-white rounded-xl">
                    <p className="font-bold text-lg">Patient Mobile App</p>
                    <p className="text-sm opacity-90">iOS / Android / Web</p>
                  </div>
                  <div className="flex justify-center"><div className="w-1 h-8 bg-[#667eea]"></div></div>
                  <div className="text-center p-6 bg-[#764ba2] text-white rounded-xl">
                    <p className="font-bold text-lg mb-2">Synapse AI Platform</p>
                    <div className="space-y-1 text-sm opacity-90">
                      <p>• NLP Symptom Analysis</p>
                      <p>• Clinical Decision Support</p>
                      <p>• Predictive Analytics</p>
                    </div>
                  </div>
                  <div className="flex justify-center"><div className="w-1 h-8 bg-[#764ba2]"></div></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-[#4A90E2] text-white rounded-xl">
                      <p className="font-bold">Medicare Australia</p>
                      <p className="text-xs mt-2">✓ Connected</p>
                    </div>
                    <div className="text-center p-4 bg-[#00C896] text-white rounded-xl">
                      <p className="font-bold">EMR Systems</p>
                      <p className="text-xs mt-2">Best Practice • Medical Director</p>
                    </div>
                  </div>
                  <div className="flex justify-center"><div className="w-1 h-8 bg-[#4A90E2]"></div></div>
                  <div className="text-center p-6 bg-[#667eea] text-white rounded-xl">
                    <p className="font-bold text-lg">Doctor Web Dashboard</p>
                    <p className="text-sm opacity-90">AI-Enhanced Clinical Workflow</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* EMR Status */}
          <Card>
            <CardContent>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-[18px] font-semibold">Connected EMR Systems</h2>
                <Badge variant="success">All Systems Operational</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {emrSystems.map((sys, i) => (
                  <div key={i} className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#667eea] transition-colors">
                    <div className="flex justify-between mb-3">
                      <div>
                        <h3 className="text-[15px] font-semibold">{sys.name}</h3>
                        <p className="text-[12px] text-gray-600">{sys.vendor}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-[11px] text-green-700">{sys.status}</span>
                      </div>
                    </div>
                    <div className="space-y-2 pt-3 border-t">
                      <div className="flex justify-between text-[12px]">
                        <span className="text-gray-600">Last sync:</span>
                        <span className="font-medium">{sys.lastSync}</span>
                      </div>
                      <div className="flex justify-between text-[12px]">
                        <span className="text-gray-600">Records:</span>
                        <span className="font-medium">{sys.recordsSynced.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Metrics */}
          <Card>
            <CardContent>
              <h2 className="text-[18px] font-semibold mb-6">Live Data Flow Metrics</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <Zap className="w-8 h-8 text-blue-600 mb-2" />
                  <p className="text-[20px] font-bold text-blue-900">45s</p>
                  <p className="text-[11px] text-blue-600">Last patient sync</p>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                  <p className="text-[20px] font-bold text-green-900">1.2s</p>
                  <p className="text-[11px] text-green-600">Medicare check</p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl">
                  <Database className="w-8 h-8 text-purple-600 mb-2" />
                  <p className="text-[20px] font-bold text-purple-900">Live</p>
                  <p className="text-[11px] text-purple-600">EMR updates</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
