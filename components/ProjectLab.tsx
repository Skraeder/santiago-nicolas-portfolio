"use client";
import type {Language,Project} from '@/data/projects';
import {FlightExperience} from '@/components/flight/FlightExperience';
import {IrrigationExperience} from '@/components/irrigation/IrrigationExperience';
import {FrameExperience} from '@/components/frame/FrameExperience';
import {FinanceExperience} from '@/components/finance/FinanceExperience';
import {ProcessExperience} from '@/components/process/ProcessExperience';
export function ProjectLab({project,language}:{project:Project;language:Language}){
 switch(project.visual){
  case 'flight': return <FlightExperience language={language}/>;
  case 'irrigation': return <IrrigationExperience language={language}/>;
  case 'frame': return <FrameExperience language={language}/>;
  case 'gap': return <FinanceExperience language={language} kind="gap"/>;
  case 'energy': return <FinanceExperience language={language} kind="energy"/>;
  case 'process': return <ProcessExperience language={language}/>;
 }
}
