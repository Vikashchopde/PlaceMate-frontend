
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';
import React from 'react';
import Sidebar from '../Components/SideBar';
import TopNavbar from '../Components/Topnavbar';
import Dashboard from '../Pages/DashBoard';
// import Flashcards from '../Pages/FlashCards';
import MockTests from '../Pages/MockTest';
import PrepChecklist from '../Pages/PrepChecklist';
import Profile from '../Pages/Profile.jsx';
import Notes from '../Pages/Notes.jsx';
import ResumeAnalyzer from '../Pages/ResumeAnalyzer';
import Auth from '../Auth/Auth.jsx';

import DSATopicPage from "../Pages/DSATopic.jsx";
import MockTestPage from "../Pages/MockTestsPage.jsx";
import MockTestAttemptPage from '../Pages/MockTestAttemptPage.jsx';
import AptitudeTopics from '../Aptitude/AptitudeTopic';
import AptitudeQuestionsPage from '../Aptitude/AptitudeQuestionPage.jsx'; 
import DSAQuestionsPage from '../Pages/DSAQuestionsPage.jsx';
import CompanyPreparationPage from "../Companies/CompanyPreprationPage.jsx"
import AptitudeTopicsPage from '../Companies/AptitudeTopicsPage.jsx';
import PercentageQuestions from '../Companies/AptitudePage/PercentageQuestions.jsx';
import NumberSystem from '../Companies/AptitudePage/NumberSytesm.jsx';
import TimeAndWork from '../Companies/AptitudePage/TimeAndWork.jsx';
import SimpleInterest from '../Companies/AptitudePage/SimpleInterest.jsx';
import TimeSpeedDistance from '../Companies/AptitudePage/TimeSpeedDistance.jsx';
import ProfitAndLoss from '../Companies/AptitudePage/ProfiteAndLose.jsx';
import RatioAndProportion from '../Companies/AptitudePage/RadioAndProportion.jsx';
import LCMandHCF from '../Companies/AptitudePage/LCMandHCF.jsx';
import MixtureAlligation from '../Companies/AptitudePage/MixtureAndAlligation.jsx';
import Probability from '../Companies/AptitudePage/Probability.jsx';
import PermutationCombination from '../Companies/AptitudePage/PermutationAndCombination.jsx';
import Progression from '../Companies/AptitudePage/Progression.jsx';
import Mensuration from '../Companies/AptitudePage/Mensuration.jsx';
import DataInterpretation from '../Companies/AptitudePage/DataInterpretation.jsx';
import ClocksCalendars from '../Companies/AptitudePage/ClocksCalendars.jsx';
import NumberSeries from '../Companies/ReasoningPage/NumberSeries.jsx'; // Reasoning Questions
import Analogy from '../Companies/ReasoningPage/Analogy.jsx';
import BloodRelation from '../Companies/ReasoningPage/BloodRelation.jsx';
import CodingDecoding from '../Companies/ReasoningPage/CodingDecoding.jsx';
import SeatingArrangement from '../Companies/ReasoningPage/SeatingArrangement.jsx';
import DataSufficiency from '../Companies/ReasoningPage/DataSufficiency.jsx';
import Puzzle from '../Companies/ReasoningPage/Puzzle.jsx';
import DirectionSense from '../Companies/ReasoningPage/DirectionSence.jsx';
import LogicalStatements from '../Companies/ReasoningPage/LogicalStatement.jsx';
import ReadingComprehension from '../Companies/ReasoningPage/ReadingComprehension.jsx';
import FillBlanks from '../Companies/ReasoningPage/FillBlanks.jsx';
import SynonymsAntonyms from '../Companies/ReasoningPage/Synonyms&Antonyms.jsx';

// DSA TOPIC
import DsaTopics from '../Pages/DSATopic.jsx';
// Technical Topic 
import TechnicalTopics from '../Companies/TechnicalTopic.jsx';
import Technical from '../Companies/Technical.jsx';

// HR section
import HRQuestionsPage from '../Companies/HR.jsx';
// import Auth from '../../../Auth/Auth.jsx';

export default function Layout() {

  return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <TopNavbar />
          <main className="p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/resume" element={<ResumeAnalyzer />} />
              <Route path="/checklist" element={<PrepChecklist />} />
              <Route path="/flashcards" element={<Notes />} />
              <Route path="/mock-tests" element={<MockTests />} />
              <Route path="/profile/:userId" element={<Profile />} />
              <Route path="/Auth" element={<Auth />} />
              <Route path="/tasks/mocktest" element={<MockTestPage />} />
              <Route path="/tasks/mock/:id" element={<MockTestAttemptPage />} />
              <Route path="/tasks/aptitude" element={<AptitudeTopics />} />
              <Route path="/tasks/aptitude/:topic" element={<AptitudeQuestionsPage />} />
              <Route path="/tasks/dsa" element={<DSATopicPage />} />
              <Route path="/tasks/dsa/:topic" element={<DSAQuestionsPage />} /> 
              <Route path="/company/:company" element={<CompanyPreparationPage />} />
              <Route path="/company/:company/aptitude" element={<AptitudeTopicsPage />} />
              <Route path="/company/:company/aptitude/percentage" element={<PercentageQuestions />} />
              <Route path="/company/:company/aptitude/number-system" element={<NumberSystem />} />
              <Route path="/company/:company/aptitude/work-&-time" element={<TimeAndWork />} />
              <Route path="/company/:company/aptitude/simple-&-compound-interest" element={<SimpleInterest />} />
              <Route path="/company/:company/aptitude/time,-speed-&-distance" element={<TimeSpeedDistance />} />
              <Route path="/company/:company/aptitude/profit-&-loss" element={<ProfitAndLoss />} />
              <Route path="/company/:company/aptitude/ratio-&-proportion" element={<RatioAndProportion />} />
              <Route path="/company/:company/aptitude/lcm-&-hcf" element={<LCMandHCF />} />
              <Route path="/company/:company/aptitude/mixtures-&-alligation" element={<MixtureAlligation />} />
              <Route path="/company/:company/aptitude/probability" element={<Probability />} />
              <Route path="/company/:company/aptitude/permutations-&-combinations" element={<PermutationCombination />} />
              <Route path="/company/:company/aptitude/progressions" element={<Progression />} />
              <Route path="/company/:company/aptitude/mensuration" element={<Mensuration />} />
              <Route path="/company/:company/aptitude/data-interpretation" element={<DataInterpretation />} />
              <Route path="/company/:company/aptitude/clocks-&-calendars" element={<ClocksCalendars />} />

              //-----------Resoning Routes--------------//

              <Route path="/company/:company/reasoning/number-series" element={<NumberSeries />} />
              <Route path="/company/:company/reasoning/analogy" element={<Analogy />} />
              <Route path="/company/:company/reasoning/blood-relations" element={<BloodRelation />} />
              <Route path="/company/:company/reasoning/coding-decoding" element={<CodingDecoding />} />
              <Route path="/company/:company/reasoning/seating-arrangement" element={<SeatingArrangement />} />
              <Route path="/company/:company/reasoning/data-sufficiency" element={<DataSufficiency />} />
              <Route path="/company/:company/reasoning/puzzles" element={<Puzzle />} />
              <Route path="/company/:company/reasoning/direction-sense" element={<DirectionSense />} />
              <Route path="/company/:company/reasoning/logical-statements" element={<LogicalStatements />} />
              <Route path="/company/:company/reasoning/reading-comprehension" element={<ReadingComprehension />} />
              <Route path="/company/:company/reasoning/fill-in-the-blanks" element={<FillBlanks />} />
              <Route path="/company/:company/reasoning/synonyms-&-antonyms" element={<SynonymsAntonyms />} />

              //-------------------DSA TOPIC--------------//
              <Route path="/company/:company/dsa" element={<DsaTopics />} />

              //----------------Technical Topic------------//
              <Route path="/company/:company/technical" element={<TechnicalTopics />} />
              <Route path="/company/:company/technical/:topic" element={<Technical />} />

              //-----------------HR----------------------//
              <Route path="/company/:company/hr" element={<HRQuestionsPage />} />




              {/* <Route path="/company/:company/aptitude/:topic" element={<AptitudeQuestions />} /> */}
              {/* <Route path="/company/:company/reasoning/:topic" element={<ReasoningQuestionPage />} /> */}

            </Routes>
          </main>
        </div>
      </div>
  );
}
