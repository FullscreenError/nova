import test from 'node:test'
import assert from 'node:assert/strict'
import { oemWorkflow } from '../src/oemWorkflowData.js'
import { getServiceQuestions, commonQuestions, manufacturerMoqAnswer } from '../src/serviceQuestions.js'

test('OEM workflow includes every requested stage and four approval gates in three languages',()=>{
  assert.deepEqual(oemWorkflow.stages.map(stage=>stage.title[1]),[
    'Project Requirements','Feasibility Review','Product & Commercial Confirmation','Sampling','Sample Review',
    'Final Approval & Specification Freeze','Production Preparation','Manufacturing & Quality Control',
    'Delivery & Documentation','Project Review & Repeat Orders',
  ])
  assert.deepEqual(oemWorkflow.gates.map(gate=>gate.title[1]),['Project Setup','Sampling','Mass Production','Delivery'])
  for(const item of [...oemWorkflow.stages,...oemWorkflow.gates]){
    for(const field of ['title','body']){
      assert.equal(item[field].length,3)
      assert.ok(item[field].every(value=>typeof value==='string'&&value.trim().length>0))
    }
  }
  assert.match(oemWorkflow.stages[3].body[1],/approximately three working days/)
  assert.match(oemWorkflow.stages[5].body[1],/label content, packaging materials and acceptance standards/)
  assert.match(oemWorkflow.gates[2].body[1],/approved in writing/)
})

test('manufacturer FAQ terms are isolated and do not mutate shared service answers',()=>{
  const original=JSON.stringify(commonQuestions)
  for(const index of [0,2,3]){
    const faq=getServiceQuestions(index)
    assert.deepEqual(faq.at(-2),commonQuestions[0])
  }
  const manufacturer=getServiceQuestions(1)
  assert.deepEqual(manufacturer.at(-2)[1],manufacturerMoqAnswer)
  assert.match(manufacturer.at(-2)[1][1],/30–45 days after order placement and packaging approval/)
  assert.match(manufacturer[0][1][1],/production-line fit/)
  assert.match(manufacturer[1][1][1],/label content, packaging materials and acceptance standards/)
  assert.match(manufacturer[2][1][1],/compliance checklists/)
  assert.equal(JSON.stringify(commonQuestions),original)
})