import React, { use } from 'react';
import IssueCart from '../IssueCart/IssueCart';
import ClickCard from '../ClickCard/ClickCard';

const Main = ({ issuesPromise,cart,setCart,inProgress,setInProgress,resolved,setResolved}) => {

  const issues = use(issuesPromise);

  const handleSelectedIssue = (issue) => {

    const exists = cart.some(item => item.id === issue.id);

    if (exists) return;

    setCart([...cart, issue]);
    setInProgress(inProgress + 1);
  };

  return (
    <div className="flex justify-evenly mt-6">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">

        {
        issues.map(issue => (
          <IssueCart key={issue.id} issue={issue} handleSelectedIssue={handleSelectedIssue}></IssueCart>
        ))
        }

      </div>

      <div className="w-1/3">
        <ClickCard cart={cart} setCart={setCart} inProgress={inProgress} setInProgress={setInProgress}
          resolved={resolved} setResolved={setResolved}
        ></ClickCard>
      </div>

    </div>
  );
};

export default Main;