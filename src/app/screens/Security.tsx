import { Shield, CheckCircle, Lock, Server, Key, FileText, AlertTriangle, Activity } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';

export function Security() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col overflow-y-auto">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#667eea] px-8 py-12 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-[42px] font-bold">Security & Compliance Center</h1>
              <div className="flex items-center gap-3 mt-2">
                <Badge variant="success" className="bg-white/20 border-white/40 text-white">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  All Systems Secure
                </Badge>
                <span className="text-[14px] text-white/80">Last audit: January 15, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-8 py-12 space-y-8">
        
        {/* Certification Badges */}
        <div className="grid grid-cols-5 gap-4">
          {[
            { name: 'ISO 27001', color: '#4A90E2', subtitle: 'Information Security' },
            { name: 'HIPAA', color: '#667eea', subtitle: 'Healthcare Privacy' },
            { name: 'ADHA Certified', color: '#00C896', subtitle: 'Australian Digital Health' },
            { name: 'SOC 2 Type II', color: '#F5A623', subtitle: 'Security Controls' },
            { name: 'GDPR', color: '#E24A4A', subtitle: 'Data Protection' },
          ].map((cert, i) => (
            <Card key={i} className="text-center hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent>
                <div className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${cert.color}20` }}>
                  <Shield className="w-8 h-8" style={{ color: cert.color }} />
                </div>
                <p className="text-[16px] font-bold text-[#14171A]">{cert.name}</p>
                <p className="text-[12px] text-[#657786] mt-1">{cert.subtitle}</p>
                <Badge variant="success" className="mt-2 text-[10px]">Certified</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Real-time Security Status */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardContent>
              <h2 className="text-[24px] font-bold text-[#14171A] mb-6">System Health</h2>
              <div className="space-y-4">
                {[
                  'Data encrypted at rest (AES-256)',
                  'Data encrypted in transit (TLS 1.3)',
                  'Multi-factor authentication enabled',
                  'Intrusion detection active',
                  'Backup systems operational',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0" />
                    <span className="text-[15px] text-[#14171A]">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-[#E1E8ED]">
                <p className="text-[14px] text-[#657786] mb-2">Last Security Audit</p>
                <p className="text-[18px] font-semibold text-[#00C896]">January 15, 2026 - Passed ✓</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#00C896]/10 to-[#00b386]/10">
            <CardContent>
              <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Security Track Record</h2>
              <div className="text-center mb-6">
                <p className="text-[72px] font-bold text-[#00C896] leading-none">847</p>
                <p className="text-[16px] text-[#14171A] font-medium">Days Without Security Incidents</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#14171A]">Intrusions blocked</span>
                  <span className="text-[18px] font-bold text-[#00C896]">12,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#14171A]">Phishing attempts blocked</span>
                  <span className="text-[18px] font-bold text-[#00C896]">3,291</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#14171A]">Malware detections</span>
                  <span className="text-[18px] font-bold text-[#00C896]">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] text-[#14171A]">Data breaches</span>
                  <span className="text-[18px] font-bold text-[#00C896]">0</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Residency */}
        <Card>
          <CardContent>
            <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Data Residency - Australian Sovereignty</h2>
            <div className="grid grid-cols-4 gap-6">
              <div className="col-span-3">
                <div className="bg-gradient-to-br from-[#F5F7FA] to-[#E1E8ED] rounded-lg p-12 h-64 flex items-center justify-center border-2 border-[#E1E8ED]">
                  <div className="text-center">
                    <div className="text-[64px] mb-4">🇦🇺</div>
                    <p className="text-[24px] font-bold text-[#14171A]">All Data Stored in Australia</p>
                    <p className="text-[14px] text-[#657786] mt-2">No offshore data storage or processing</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <Card className="bg-[#4A90E2]/10">
                  <CardContent className="text-center">
                    <Server className="w-8 h-8 text-[#4A90E2] mx-auto mb-2" />
                    <p className="text-[14px] font-medium text-[#14171A]">Primary</p>
                    <p className="text-[12px] text-[#657786]">Sydney Data Center</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#667eea]/10">
                  <CardContent className="text-center">
                    <Server className="w-8 h-8 text-[#667eea] mx-auto mb-2" />
                    <p className="text-[14px] font-medium text-[#14171A]">Backup</p>
                    <p className="text-[12px] text-[#657786]">Melbourne Data Center</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#00C896]/10">
                  <CardContent className="text-center">
                    <Server className="w-8 h-8 text-[#00C896] mx-auto mb-2" />
                    <p className="text-[14px] font-medium text-[#14171A]">DR</p>
                    <p className="text-[12px] text-[#657786]">Brisbane Data Center</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audit Log */}
        <Card>
          <CardContent>
            <h2 className="text-[24px] font-bold text-[#14171A] mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6 text-[#667eea]" />
              Complete Audit Trail - All Access Logged
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead className="bg-[#F5F7FA] border-b border-[#E1E8ED]">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">Timestamp</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">User</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">Action</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">Patient ID</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">IP Address</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">Device</th>
                    <th className="px-4 py-3 text-left font-semibold text-[#14171A]">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['2026-02-08 14:32:18', 'Dr. Rodriguez', 'View Patient Record', 'P-12847', '203.12.45.89', 'Desktop-Chrome', 'Authorized'],
                    ['2026-02-08 14:30:05', 'Dr. Rodriguez', 'Generate Prescription', 'P-12847', '203.12.45.89', 'Desktop-Chrome', 'Authorized'],
                    ['2026-02-08 14:15:22', 'System', 'AI Brief Generation', 'P-12847', 'Internal', 'Auto', 'Completed'],
                    ['2026-02-08 14:10:47', 'Dr. Rodriguez', 'Start Consultation', 'P-12847', '203.12.45.89', 'Desktop-Chrome', 'Authorized'],
                    ['2026-02-08 13:55:12', 'Dr. Rodriguez', 'View Patient List', '-', '203.12.45.89', 'Desktop-Chrome', 'Authorized'],
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-[#E1E8ED] hover:bg-[#F5F7FA]">
                      <td className="px-4 py-3 text-[#14171A] font-mono">{row[0]}</td>
                      <td className="px-4 py-3 text-[#14171A]">{row[1]}</td>
                      <td className="px-4 py-3 text-[#14171A]">{row[2]}</td>
                      <td className="px-4 py-3 text-[#14171A] font-mono">{row[3]}</td>
                      <td className="px-4 py-3 text-[#657786] font-mono">{row[4]}</td>
                      <td className="px-4 py-3 text-[#657786]">{row[5]}</td>
                      <td className="px-4 py-3">
                        <Badge variant="success" className="text-[10px]">✓ {row[6]}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[12px] text-[#657786] mt-4">Retention: 7 years (compliance requirement)</p>
          </CardContent>
        </Card>

        {/* Patient Consent */}
        <Card>
          <CardContent>
            <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Granular Patient Consent Controls</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-[14px] font-medium text-[#14171A] mb-4">Example: Sarah Chen's Consent Preferences</p>
                <div className="space-y-3">
                  {[
                    { label: 'Share with GP', enabled: true },
                    { label: 'Share with specialists', enabled: true },
                    { label: 'Share with hospitals', enabled: true },
                    { label: 'Share with pharmacies', enabled: true },
                    { label: 'Share with My Health Record', enabled: true },
                    { label: 'Use for AI training (anonymized)', enabled: true },
                    { label: 'Include in research (anonymized)', enabled: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                        item.enabled ? 'bg-[#00C896] border-[#00C896]' : 'border-[#E1E8ED]'
                      }`}>
                        {item.enabled && <CheckCircle className="w-4 h-4 text-white" />}
                      </div>
                      <span className="text-[14px] text-[#14171A]">{item.label}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[12px] text-[#657786] mt-4">
                  Patient can modify via app at any time • Consent version tracking • Full audit trail available
                </p>
              </div>

              <div>
                <p className="text-[14px] font-medium text-[#14171A] mb-4">Encryption Standards</p>
                <div className="space-y-3">
                  <Card className="bg-[#4A90E2]/10">
                    <CardContent>
                      <div className="flex items-center gap-3 mb-2">
                        <Lock className="w-5 h-5 text-[#4A90E2]" />
                        <p className="text-[14px] font-semibold text-[#14171A]">At-rest</p>
                      </div>
                      <p className="text-[13px] text-[#657786]">AES-256-GCM encryption</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#667eea]/10">
                    <CardContent>
                      <div className="flex items-center gap-3 mb-2">
                        <Key className="w-5 h-5 text-[#667eea]" />
                        <p className="text-[14px] font-semibold text-[#14171A]">In-transit</p>
                      </div>
                      <p className="text-[13px] text-[#657786]">TLS 1.3 protocol</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-[#00C896]/10">
                    <CardContent>
                      <div className="flex items-center gap-3 mb-2">
                        <Server className="w-5 h-5 text-[#00C896]" />
                        <p className="text-[14px] font-semibold text-[#14171A]">Key Management</p>
                      </div>
                      <p className="text-[13px] text-[#657786]">AWS KMS (Australian region)</p>
                    </CardContent>
                  </Card>
                </div>
                <p className="text-[12px] text-[#657786] mt-4">
                  Key rotation: Automated every 90 days
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compliance Documentation */}
        <Card>
          <CardContent>
            <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Compliance Documentation</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Privacy Impact Assessment (PIA)',
                'Security Risk Assessment',
                'Data Protection Policy',
                'Incident Response Plan',
                'Business Continuity Plan',
                'Penetration Test Report (latest)',
              ].map((doc, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-[#F5F7FA] rounded-lg hover:bg-[#E1E8ED] cursor-pointer transition-colors">
                  <FileText className="w-5 h-5 text-[#667eea]" />
                  <span className="text-[14px] text-[#14171A]">{doc}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
