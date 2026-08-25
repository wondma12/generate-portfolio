import React from 'react';

export const Homelab = () => {
  const services = [
    { name: 'Proxmox VE', description: 'Virtualization host', status: '🟢' },
    { name: 'TrueNAS', description: 'Network attached storage', status: '🟢' },
    { name: 'Pi-hole', description: 'Network-wide ad blocker', status: '🟢' },
    { name: 'Home Assistant', description: 'Smart home automation', status: '🟡' },
  ];

  return (
    <section id="homelab" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">Homelab</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Infrastructure</h3>
          <ul className="space-y-3">
            {services.map((service, index) => (
              <li key={index} className="flex justify-between items-center">
                <span className="font-medium">{service.name}</span>
                <span className="text-sm text-base-content/60 flex items-center gap-2">
                  <span>{service.status}</span>
                  {service.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Hardware</h3>
          <ul className="space-y-2 text-base-content/80">
            <li>• Intel NUC 10th Gen (i5, 32GB RAM)</li>
            <li>• 1TB NVMe + 2TB HDD</li>
            <li>• Raspberry Pi 4 (4GB)</li>
            <li>• Ubiquiti Network Stack</li>
          </ul>
        </div>
      </div>
    </section>
  );
};