import React from 'react';

const IssueCart = ({ issue, handleSelectedIssue }) => {

  return (
    <div className="bg-gray-100 rounded-xl p-4 cursor-pointer hover:bg-gray-200"
      onClick={() => handleSelectedIssue(issue)}>

      <h2 className="font-bold text-lg">{issue.title}</h2>

      <p className="text-sm">{issue.description}</p>

      <div className="flex justify-between items-center mt-3">

        <div className="grid grid-cols-2 gap-2 text-sm">
          <p>ID: {issue.id}</p>
          <p>{issue.priority}</p>
        </div>

        <small>{issue.createdAt}</small>

      </div>

    </div>
  );
};

export default IssueCart;