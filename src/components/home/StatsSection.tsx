import React from 'react';
import { Users, TrendingUp, Award, Target } from 'lucide-react';
import CountUp from '../ui/CountUp';

const StatsSection = () => {
    const stats = [
        {
            icon: TrendingUp,
            target: 6,
            suffix: '+',
            label: 'Years in the Industry',
            description: 'Established expertise since 2019',
            color: 'from-teal-400 to-emerald-400'
        },
        {
            icon: Users,
            target: 275,
            suffix: '+',
            label: 'Happy Clients',
            description: '7+ International, 250+ Indian clients',
            color: 'from-teal-400 to-emerald-400'
        },
        {
            icon: Target,
            target: 10000,
            suffix: '+',
            label: 'Leads Generated',
            description: 'Quality leads delivered consistently',
            color: 'from-teal-400 to-emerald-400'
        },
        {
            icon: Award,
            target: 5,
            suffix: 'M+',
            label: 'Revenue Generated',
            description: 'For our clients worldwide',
            color: 'from-teal-400 to-emerald-400'
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">
                        Our Journey in <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Numbers</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        A brief recap of our growth, success and impact over the years.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center">
                            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${stat.color} p-4 mb-6 text-white shadow-lg flex items-center justify-center`}>
                                <stat.icon className="w-8 h-8 text-white" strokeWidth={2} />
                            </div>
                            <div className="text-4xl font-bold text-blue-500 mb-3">
                                <CountUp end={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="font-bold text-gray-900 mb-2 text-lg">
                                {stat.label}
                            </div>
                            <div className="text-sm text-muted-foreground font-medium leading-relaxed">
                                {stat.description}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsSection;
