import { Briefcase, Building2, Home, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const targetUsers = [
    {
        key: 'individuals',
        icon: User,
        gradient: 'from-blue-500 to-indigo-500',
        bgColor: 'bg-blue-500',
    },
    {
        key: 'freelancers',
        icon: Briefcase,
        gradient: 'from-purple-500 to-pink-500',
        bgColor: 'bg-purple-500',
    },
    {
        key: 'businesses',
        icon: Building2,
        gradient: 'from-orange-500 to-red-500',
        bgColor: 'bg-orange-500',
    },
    {
        key: 'families',
        icon: Home,
        gradient: 'from-green-500 to-teal-500',
        bgColor: 'bg-green-500',
    },
];

export default function TargetUsersSection() {
    const { t } = useTranslation();

    return (
        <section id="for-who" className="py-24 lg:py-32 bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                        {t('landing.target_users.title')}{' '}
                        <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                            {t('landing.target_users.title_highlight')}
                        </span>
                    </h2>
                    <p className="text-lg text-zinc-600 dark:text-zinc-400">
                        {t('landing.target_users.subtitle')}
                    </p>
                </div>

                {/* Users Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {targetUsers.map((user) => {
                        const Icon = user.icon;
                        return (
                            <div
                                key={user.key}
                                className="group relative bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6 lg:p-8 border border-zinc-200 dark:border-zinc-800 hover:border-transparent hover:shadow-xl transition-all duration-300 overflow-hidden"
                            >
                                {/* Background Gradient on Hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${user.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                                {/* Icon */}
                                <div className={`relative w-16 h-16 ${user.bgColor} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className="w-8 h-8 text-white" />
                                </div>

                                {/* Title */}
                                <h3 className="relative text-xl font-semibold text-zinc-900 dark:text-white mb-3">
                                    {t(`landing.target_users.users.${user.key}.title`)}
                                </h3>

                                {/* Description */}
                                <p className="relative text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                    {t(`landing.target_users.users.${user.key}.description`)}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
