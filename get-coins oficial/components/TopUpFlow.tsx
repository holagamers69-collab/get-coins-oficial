import React, { useState, useEffect } from 'react';
import { CoinPackage, VerifiedUser } from '../types';
import { COIN_PACKAGES, PAYMENT_METHODS } from '../constants';
import { generateThankYouMessage, getTrendingPromotions } from '../services/geminiService';
import { UserIcon } from './icons/UserIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { VisaIcon } from './icons/VisaIcon';
import { MastercardIcon } from './icons/MastercardIcon';
import { PayPalIcon } from './icons/PayPalIcon';
import { LockIcon } from './icons/LockIcon';

type Step = 'user_entry' | 'user_selection' | 'package_selection' | 'payment' | 'summary' | 'confirmation';

const StepIndicator: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => {
  return (
    <div className="flex items-center justify-center space-x-2 mb-8">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`w-8 h-2 rounded-full transition-colors ${
            index < currentStep ? 'bg-primary' : 'bg-gray-300'
          }`}
        ></div>
      ))}
    </div>
  );
};

const TopUpFlow: React.FC = () => {
    const [step, setStep] = useState<Step>('user_entry');
    const [username, setUsername] = useState('');
    const [verifiedUser, setVerifiedUser] = useState<VerifiedUser | null>(null);
    const [foundUsers, setFoundUsers] = useState<VerifiedUser[]>([]);
    const [selectedPackage, setSelectedPackage] = useState<CoinPackage | null>(null);
    const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    const [thankYouMessage, setThankYouMessage] = useState('');
    const [isGeneratingMessage, setIsGeneratingMessage] = useState(false);
    const [promotions, setPromotions] = useState({ text: '', sources: [] });
    const [isLoadingPromotions, setIsLoadingPromotions] = useState(true);

    useEffect(() => {
        if (step !== 'user_entry') {
            const fetchPromos = async () => {
                setIsLoadingPromotions(true);
                const promoData = await getTrendingPromotions();
                setPromotions(promoData as { text: string; sources: string[] });
                setIsLoadingPromotions(false);
            };
            fetchPromos();
        }
    }, [step]);

    const handleVerifyUser = () => {
        if (!username.trim()) return;
        setIsVerifying(true);
        // Simulate finding multiple users with a delay
        setTimeout(() => {
            const trimmedUsername = username.trim().toLowerCase();
            
            // Generate a list of similar users for demonstration
            const users: VerifiedUser[] = [
                {
                    username: `${trimmedUsername}`,
                    avatarUrl: `https://i.pravatar.cc/100?u=${trimmedUsername}`,
                    isSpecialMatch: true, // Highlight this as the likely TikTok match
                },
                {
                    username: `${trimmedUsername}123`,
                    avatarUrl: `https://i.pravatar.cc/100?u=${trimmedUsername}123`,
                },
                {
                    username: `TheReal_${trimmedUsername}`,
                    avatarUrl: `https://i.pravatar.cc/100?u=TheReal_${trimmedUsername}`,
                },
                {
                    username: `${trimmedUsername}_fan`,
                    avatarUrl: `https://i.pravatar.cc/100?u=${trimmedUsername}_fan`,
                }
            ];
            
            setFoundUsers(users);
            setIsVerifying(false);
            setStep('user_selection');
        }, 1500);
    };
    
    const handleSelectUser = (user: VerifiedUser) => {
        setVerifiedUser(user);
        setStep('package_selection');
    };

    const handlePackageSelect = (pkg: CoinPackage) => {
        setSelectedPackage(pkg);
        setStep('payment');
    };
    
    const handlePaymentSelect = (methodId: string) => {
        setSelectedPayment(methodId);
        setStep('summary');
    }

    const handleConfirm = () => {
        // Simulate payment processing
        setStep('confirmation');
    };
    
    const handleGenerateMessage = async () => {
        if (!verifiedUser || !selectedPackage) return;
        setIsGeneratingMessage(true);
        const message = await generateThankYouMessage(verifiedUser.username, selectedPackage.coins);
        setThankYouMessage(message);
        setIsGeneratingMessage(false);
    };

    const resetFlow = () => {
        setStep('user_entry');
        setUsername('');
        setVerifiedUser(null);
        setFoundUsers([]);
        setSelectedPackage(null);
        setSelectedPayment(null);
        setThankYouMessage('');
    };

    const renderContent = () => {
        switch (step) {
            case 'user_entry':
                return (
                    <div className="text-center">
                        <h2 className="text-2xl font-bold mb-4">Recarga de Monedas</h2>
                        <p className="text-gray-600 mb-6">Ingresa tu nombre de usuario para comenzar.</p>
                        <div className="max-w-sm mx-auto">
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Tu nombre de usuario"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <button
                                onClick={handleVerifyUser}
                                disabled={isVerifying || !username.trim()}
                                className="w-full mt-4 bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-primary-hover disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
                            >
                                {isVerifying ? 'Buscando...' : 'Buscar Usuario'}
                            </button>
                            <div className="mt-8 text-center">
                                <div className="inline-flex items-center">
                                    <LockIcon className="w-4 h-4 text-gray-400 mr-2" />
                                    <p className="text-xs text-gray-500">
                                        Sus transacciones son confidenciales a través de <strong>Get Coins Secure Pay</strong>.
                                    </p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    Todos los pagos son monitoreados por entidades reguladoras para garantizar su seguridad.
                                </p>
                            </div>
                        </div>
                    </div>
                );
            case 'user_selection':
                return (
                    <div>
                        <h2 className="text-2xl font-bold text-center mb-4">Resultados para "{username}"</h2>
                        <p className="text-center text-gray-500 mb-8">Selecciona la cuenta correcta para recargar.</p>
                        <div className="max-w-md mx-auto space-y-3">
                            {foundUsers.map(user => (
                                <button key={user.username} onClick={() => handleSelectUser(user)} className="w-full flex items-center p-3 border border-gray-200 bg-white rounded-lg hover:border-primary hover:shadow-md transition-all duration-200 text-left">
                                    <img src={user.avatarUrl} alt="Avatar" className="w-12 h-12 rounded-full mr-4"/>
                                    <div>
                                        <p className="font-semibold text-gray-800">{user.username}</p>
                                        {user.isSpecialMatch && <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Coincidencia de TikTok</span>}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'package_selection':
                return (
                    <div>
                        <div className="text-center mb-8">
                            <img src={verifiedUser?.avatarUrl} alt="User Avatar" className="w-20 h-20 rounded-full mx-auto mb-2 border-4 border-white shadow-lg"/>
                            <p className="font-semibold text-lg">{verifiedUser?.username}</p>
                            <p className="text-sm text-green-600 font-medium">Usuario seleccionado</p>
                        </div>
                        <h2 className="text-2xl font-bold text-center mb-6">Selecciona un Paquete</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {COIN_PACKAGES.map(pkg => (
                                <button key={pkg.id} onClick={() => handlePackageSelect(pkg)} className={`p-6 border rounded-lg text-left hover:shadow-lg hover:border-primary transition-all duration-300 ${pkg.isPopular ? 'border-primary border-2 relative' : 'border-gray-200 bg-white'}`}>
                                    {pkg.isPopular && <span className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-md">POPULAR</span>}
                                    <p className="text-3xl font-bold text-gray-800">{pkg.coins.toLocaleString()}</p>
                                    <p className="text-gray-500">monedas</p>
                                    <p className="text-xl font-semibold text-primary mt-4">{pkg.formattedPrice}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'payment':
                 return (
                    <div>
                        <h2 className="text-2xl font-bold text-center mb-6">Elige tu Método de Pago</h2>
                        <div className="max-w-md mx-auto space-y-3">
                            {PAYMENT_METHODS.map(method => (
                                <button key={method.id} onClick={() => handlePaymentSelect(method.id)} className="w-full flex items-center p-4 border border-gray-200 bg-white rounded-lg hover:border-primary hover:shadow-md transition-all">
                                    <span className="font-semibold text-gray-700">{method.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                );
            case 'summary':
                const paymentMethod = PAYMENT_METHODS.find(p => p.id === selectedPayment);
                return (
                    <div>
                        <h2 className="text-2xl font-bold text-center mb-6">Resumen de Pedido</h2>
                        <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto divide-y divide-gray-200">
                           <div className="flex justify-between items-center py-3">
                                <span className="text-gray-600">Usuario:</span>
                                <span className="font-semibold">{verifiedUser?.username}</span>
                           </div>
                           <div className="flex justify-between items-center py-3">
                                <span className="text-gray-600">Paquete:</span>
                                <span className="font-semibold">{selectedPackage?.coins.toLocaleString()} monedas</span>
                           </div>
                           <div className="flex justify-between items-center py-3">
                                <span className="text-gray-600">Método de pago:</span>
                                <span className="font-semibold">{paymentMethod?.name}</span>
                           </div>
                           <div className="flex justify-between items-center pt-4">
                                <span className="text-lg font-bold text-gray-800">Total a Pagar:</span>
                                <span className="text-lg font-bold text-primary">{selectedPackage?.formattedPrice}</span>
                           </div>
                        </div>
                         <button
                            onClick={handleConfirm}
                            className="w-full max-w-md mx-auto mt-6 bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-primary-hover transition-all"
                        >
                            Confirmar y Pagar
                        </button>
                    </div>
                );
            case 'confirmation':
                return (
                    <div className="text-center">
                        <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold mb-2">¡Recarga Exitosa!</h2>
                        <p className="text-gray-600">Se enviaron {selectedPackage?.coins.toLocaleString()} monedas a la cuenta <strong>{verifiedUser?.username}</strong>.</p>
                        <p className="text-gray-600 mb-6">La transacción será procesada dentro de un máximo de 24 horas.</p>
                        
                        <div className="max-w-lg mx-auto my-8">
                             <button
                                onClick={handleGenerateMessage}
                                disabled={isGeneratingMessage}
                                className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 font-bold py-2 px-4 rounded-lg shadow-md hover:bg-yellow-500 disabled:bg-gray-300 transition-all"
                            >
                                <SparklesIcon className="w-5 h-5" />
                                {isGeneratingMessage ? 'Generando...' : 'Generar Mensaje de Agradecimiento con IA'}
                            </button>
                            {thankYouMessage && (
                                <div className="mt-4 p-4 bg-gray-100 border border-gray-200 rounded-lg text-left">
                                    <p className="text-gray-700 whitespace-pre-wrap">{thankYouMessage}</p>
                                </div>
                            )}
                        </div>
                        
                         <div className="mt-8">
                            <p className="text-sm text-gray-500 mb-3">Pagado de forma segura con:</p>
                            <div className="flex justify-center items-center space-x-6">
                                <VisaIcon className="h-6 text-gray-600" />
                                <MastercardIcon className="h-8 text-gray-600" />
                                <PayPalIcon className="h-7 text-gray-600" />
                            </div>
                        </div>

                        <button
                            onClick={resetFlow}
                            className="bg-primary text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-primary-hover transition-all mt-10"
                        >
                            Volver al Inicio
                        </button>
                    </div>
                );
        }
    };
    
    const stepMap: Record<Step, number> = {
        'user_entry': 1,
        'user_selection': 2,
        'package_selection': 3,
        'payment': 4,
        'summary': 5,
        'confirmation': 6,
    };
    
    return (
        <div className="space-y-12">
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                {step !== 'confirmation' && <StepIndicator currentStep={stepMap[step]} totalSteps={5} />}
                {renderContent()}
            </div>
            {step !== 'user_entry' && (
                 <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><SparklesIcon className="w-6 h-6 text-primary" /> Promociones y Tendencias con IA</h3>
                    {isLoadingPromotions ? (
                        <div className="space-y-2 animate-pulse">
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                        </div>
                    ) : (
                        <div>
                            <p className="text-gray-600 whitespace-pre-wrap">{promotions.text}</p>
                            {promotions.sources.length > 0 && (
                                 <div className="mt-4">
                                    <p className="text-sm font-semibold text-gray-500">Fuentes:</p>
                                    <ul className="list-disc list-inside text-sm">
                                    {promotions.sources.map((source: string, index: number) => (
                                        <li key={index}><a href={source} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate block">{new URL(source).hostname}</a></li>
                                    ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default TopUpFlow;