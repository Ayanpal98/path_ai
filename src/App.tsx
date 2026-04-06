import { useState, useEffect } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { OnboardingFlow } from "./components/onboarding/OnboardingFlow";
import { Dashboard } from "./components/dashboard/Dashboard";
import { RoadmapView } from "./components/roadmap/RoadmapView";
import { AICoach } from "./components/coach/AICoach";
import { ConsultationBooking } from "./components/consultation/ConsultationBooking";
import { PricingPlans } from "./components/pricing/PricingPlans";
import { UserProfile, Roadmap } from "@/src/types";
import { generateRoadmap } from "./lib/gemini";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Sparkles, LogIn } from "lucide-react";
import { auth, db } from "./lib/firebase";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, browserPopupRedirectResolver } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, onSnapshot } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const roadmapDocRef = doc(db, "roadmaps", firebaseUser.uid);

        try {
          const userSnap = await getDoc(userDocRef);
          if (userSnap.exists()) {
            setUser(userSnap.data() as UserProfile);
          }

          // Real-time roadmap listener
          onSnapshot(roadmapDocRef, (snap) => {
            if (snap.exists()) {
              setRoadmap(snap.data() as Roadmap);
            }
          }, (error) => {
            handleFirestoreError(error, OperationType.GET, `roadmaps/${firebaseUser.uid}`);
          });

        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
        }
      } else {
        setUser(null);
        setRoadmap(null);
      }
      setIsAuthReady(true);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setLoginError(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    
    try {
      // Using browserPopupRedirectResolver can help in some iframe/sandboxed environments
      await signInWithPopup(auth, provider, browserPopupRedirectResolver);
    } catch (error: any) {
      console.error("Login error:", error);
      let message = "An unknown error occurred during sign in.";
      
      if (error.code === 'auth/popup-blocked') {
        message = "The sign-in popup was blocked by your browser. Please allow popups for this site.";
      } else if (error.code === 'auth/unauthorized-domain') {
        message = "This domain is not authorized for Firebase Authentication. Please add it to the 'Authorized domains' list in the Firebase Console.";
      } else if (error.code === 'auth/operation-not-allowed') {
        message = "Google Sign-In is not enabled in your Firebase project. Please enable it in the Firebase Console.";
      }
      
      setLoginError(message);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setRoadmap(null);
      setActiveTab("dashboard");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  const handleOnboardingComplete = async (profileData: Partial<UserProfile>) => {
    if (!auth.currentUser) return;
    
    setIsGenerating(true);
    const newUser: UserProfile = {
      id: auth.currentUser.uid,
      name: auth.currentUser.displayName || "Alex",
      email: auth.currentUser.email || "",
      onboardingCompleted: true,
      plan: "Basic",
      ...profileData,
    } as UserProfile;

    try {
      const generatedRoadmap = await generateRoadmap(newUser);
      
      await setDoc(doc(db, "users", auth.currentUser.uid), newUser);
      await setDoc(doc(db, "roadmaps", auth.currentUser.uid), generatedRoadmap);
      
      setUser(newUser);
      setRoadmap(generatedRoadmap);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${auth.currentUser.uid}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTaskToggle = async (taskId: string) => {
    if (!roadmap || !auth.currentUser) return;

    const updatedPhases = roadmap.phases.map(phase => {
      const updatedTasks = phase.tasks.map(task => {
        if (task.id === taskId) {
          return { ...task, completed: !task.completed };
        }
        return task;
      });

      const completedCount = updatedTasks.filter(t => t.completed).length;
      const progress = Math.round((completedCount / updatedTasks.length) * 100);
      const status: "completed" | "in-progress" | "pending" = 
        progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'pending';

      return { ...phase, tasks: updatedTasks, progress, status };
    });

    const updatedRoadmap = { ...roadmap, phases: updatedPhases };
    
    try {
      await updateDoc(doc(db, "roadmaps", auth.currentUser.uid), {
        phases: updatedPhases
      });
      setRoadmap(updatedRoadmap);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `roadmaps/${auth.currentUser.uid}`);
    }
  };

  const handleUpgrade = async (plan: 'Basic' | 'Pro' | 'Premium') => {
    if (!user || !auth.currentUser) return;
    const updatedUser = { ...user, plan };
    
    try {
      await updateDoc(doc(db, "users", auth.currentUser.uid), { plan });
      setUser(updatedUser);
      setActiveTab("dashboard");
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
    }
  };

  if (isLoading || !isAuthReady) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (!auth.currentUser) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-8 text-center space-y-8">
        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/20">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white tracking-tight">PathWise AI</h1>
          <p className="text-zinc-400 max-w-md mx-auto">
            Your premium AI-powered career roadmap and coaching platform. Sign in to start your journey.
          </p>
        </div>

        {loginError && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md w-full p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-3 text-left"
          >
            <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-red-500">Sign-in Error</p>
              <p className="text-xs text-red-400 leading-relaxed">{loginError}</p>
            </div>
          </motion.div>
        )}

        <Button 
          onClick={handleLogin}
          size="lg"
          className="h-14 px-8 bg-white text-zinc-950 hover:bg-zinc-200 font-bold text-lg rounded-2xl transition-all"
        >
          <LogIn className="w-5 h-5 mr-2" />
          Sign in with Google
        </Button>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-8 text-center space-y-6">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
          <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-indigo-400 animate-pulse" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-white tracking-tight">Crafting Your Future...</h2>
          <p className="text-zinc-400 max-w-md mx-auto">
            Our AI is analyzing your profile and current market trends to generate a personalized career roadmap just for you.
          </p>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    );
  }

  if (!user || !roadmap) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const overallProgress = Math.round(
    (roadmap.phases.reduce((acc, p) => acc + p.progress, 0) / roadmap.phases.length)
  );

  const currentPhase = roadmap.phases.find(p => p.id === roadmap.currentPhaseId) || roadmap.phases[0];
  const currentTask = currentPhase.tasks.find(t => t.id === roadmap.currentTaskId) || currentPhase.tasks[0];

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} plan={user.plan} onSignOut={handleSignOut} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userName={user.name} progress={overallProgress} />
        
        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === "dashboard" && (
                <Dashboard roadmap={roadmap} onTaskComplete={handleTaskToggle} />
              )}
              {activeTab === "roadmap" && (
                <RoadmapView roadmap={roadmap} onTaskToggle={handleTaskToggle} plan={user.plan} />
              )}
              {activeTab === "tasks" && (
                <div className="p-8 text-center text-zinc-500">Task List View (Coming Soon)</div>
              )}
              {activeTab === "progress" && (
                <div className="p-8 text-center text-zinc-500">Detailed Analytics (Coming Soon)</div>
              )}
              {activeTab === "coach" && (
                <AICoach roadmap={roadmap} currentTask={currentTask} />
              )}
              {activeTab === "settings" && (
                <PricingPlans currentPlan={user.plan} onUpgrade={handleUpgrade} />
              )}
              {activeTab === "consultation" && (
                <ConsultationBooking />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
