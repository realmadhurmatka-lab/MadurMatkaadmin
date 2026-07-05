"use client";
import React from 'react';
import SingleFieldView from '../_components/SingleFieldView';

export default function PredictionsPage() {
    return <SingleFieldView title="Winner Prediction" placeholder="Enter prediction text..." dbNode="predictions" />;
}
