import { FeatureItemProps } from "@/types/element";

const FeatureItem = ({ feature, isMobile = false }: FeatureItemProps) => {
    if (isMobile) {
        return (
            <div className="bg-white/50 backdrop-blur-md rounded-2xl p-4 border border-gray-100 shadow-xs">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{feature.emoji}</span>
                    <span className="text-[16px] text-slate-800 font-eudoxsussans-bold">{feature.title.replace(':', '')}</span>
                </div>
                <p className="text-[14px] text-slate-600 leading-[24px] font-eudoxsussans-medium">{feature.desc}</p>
            </div>
        );
    }

    return (
        <li className="group flex gap-4">
            <div className="relative flex-shrink-0">
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30 transition-transform duration-300 ease-out`}>
                    <img src={feature.icon} alt={feature.title} className="w-6 h-6 drop-shadow-sm" />
                </div>
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient.replace('500', '400')} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out`}></div>
            </div>
            <div className="flex flex-col">
                <span className="text-[18px] text-slate-800 leading-[28px] font-eudoxsussans-bold mb-1 flex items-center gap-2">
                    {feature.emoji} {feature.title}
                </span>
                <span className="text-[16px] text-slate-600 leading-[26px] font-eudoxsussans-medium">{feature.desc}</span>
            </div>
        </li>
    );
};

export default FeatureItem;