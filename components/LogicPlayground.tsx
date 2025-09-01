'use client';

import { useState } from 'react';

interface LogicPlaygroundProps {
  userLevel: number;
}

export default function LogicPlayground({ userLevel }: LogicPlaygroundProps) {
  const [selectedTool, setSelectedTool] = useState('truth-table');
  const [expression, setExpression] = useState('P ∧ Q');
  const [variables, setVariables] = useState(['P', 'Q']);
  const [truthTable, setTruthTable] = useState<boolean[][]>([]);

  const tools = [
    { id: 'truth-table', name: 'Truth Tables', icon: '📊' },
    { id: 'venn', name: 'Venn Diagrams', icon: '⭕' },
    { id: 'proof', name: 'Proof Builder', icon: '📝' },
    { id: 'logic-gates', name: 'Logic Gates', icon: '⚡' },
  ];

  const logicalOperators = [
    { symbol: '∧', name: 'AND', description: 'Conjunction' },
    { symbol: '∨', name: 'OR', description: 'Disjunction' },
    { symbol: '¬', name: 'NOT', description: 'Negation' },
    { symbol: '→', name: 'IMPLIES', description: 'Implication' },
    { symbol: '↔', name: 'IFF', description: 'Biconditional' },
    { symbol: '⊕', name: 'XOR', description: 'Exclusive OR' },
  ];

  const generateTruthTable = () => {
    const rows = Math.pow(2, variables.length);
    const table: boolean[][] = [];
    
    for (let i = 0; i < rows; i++) {
      const row: boolean[] = [];
      for (let j = 0; j < variables.length; j++) {
        row.push((i >> (variables.length - 1 - j)) & 1 ? true : false);
      }
      table.push(row);
    }
    setTruthTable(table);
  };

  const insertOperator = (symbol: string) => {
    setExpression(expression + ' ' + symbol + ' ');
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            Logic Playground
          </h1>
          <p className="text-gray-400">Interactive tools to explore logical concepts</p>
        </div>

        {/* Tool Selector */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
                selectedTool === tool.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600'
                  : 'bg-white/5 hover:bg-white/10 border border-white/10'
              }`}
            >
              <span className="text-xl">{tool.icon}</span>
              <span>{tool.name}</span>
            </button>
          ))}
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1">
            <div className="bg-black/50 backdrop-blur-md rounded-2xl border border-white/10 p-6">
              <h3 className="text-xl font-semibold mb-4">Expression Builder</h3>
              
              {/* Expression Input */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Logical Expression</label>
                <input
                  type="text"
                  value={expression}
                  onChange={(e) => setExpression(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-purple-500 focus:outline-none transition"
                  placeholder="Enter expression..."
                />
              </div>

              {/* Variables */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Variables</label>
                <div className="flex flex-wrap gap-2">
                  {variables.map((v, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-500/20 rounded-lg border border-purple-500/30">
                      {v}
                    </span>
                  ))}
                  <button className="px-3 py-1 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition">
                    + Add
                  </button>
                </div>
              </div>

              {/* Operators */}
              <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Logical Operators</label>
                <div className="grid grid-cols-3 gap-2">
                  {logicalOperators.map((op) => (
                    <button
                      key={op.symbol}
                      onClick={() => insertOperator(op.symbol)}
                      className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition group"
                      title={op.description}
                    >
                      <div className="text-xl">{op.symbol}</div>
                      <div className="text-xs text-gray-500 group-hover:text-gray-300">{op.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={generateTruthTable}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Generate Truth Table
              </button>
            </div>

            {/* Greek Logic Terms */}
            <div className="mt-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/20">
              <h3 className="text-lg font-semibold mb-3">Greek Logic Terms</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Logos (λόγος)</span>
                  <span>Logic, Reason</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Syllogismos (συλλογισμός)</span>
                  <span>Syllogism</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Apodeixis (ἀπόδειξις)</span>
                  <span>Proof</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="lg:col-span-2">
            <div className="bg-black/50 backdrop-blur-md rounded-2xl border border-white/10 p-6">
              {selectedTool === 'truth-table' && (
                <>
                  <h3 className="text-xl font-semibold mb-4">Truth Table Output</h3>
                  
                  {truthTable.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            {variables.map((v) => (
                              <th key={v} className="px-4 py-2 text-left">{v}</th>
                            ))}
                            <th className="px-4 py-2 text-left">{expression}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {truthTable.map((row, i) => (
                            <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition">
                              {row.map((value, j) => (
                                <td key={j} className="px-4 py-2">
                                  <span className={value ? 'text-green-400' : 'text-red-400'}>
                                    {value ? 'T' : 'F'}
                                  </span>
                                </td>
                              ))}
                              <td className="px-4 py-2">
                                <span className="text-purple-400">?</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <div className="text-6xl mb-4">📊</div>
                      <p>Enter an expression and click Generate to see the truth table</p>
                    </div>
                  )}

                  {/* Logical Equivalences */}
                  <div className="mt-8 p-4 bg-purple-500/10 rounded-xl border border-purple-500/20">
                    <h4 className="font-semibold mb-2">Common Logical Equivalences</h4>
                    <div className="space-y-1 text-sm font-mono">
                      <div>De Morgan: ¬(P ∧ Q) ≡ ¬P ∨ ¬Q</div>
                      <div>Implication: P → Q ≡ ¬P ∨ Q</div>
                      <div>Contrapositive: P → Q ≡ ¬Q → ¬P</div>
                    </div>
                  </div>
                </>
              )}

              {selectedTool === 'venn' && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">⭕</div>
                  <h3 className="text-xl font-semibold mb-2">Venn Diagrams</h3>
                  <p className="text-gray-400">Visualize set relationships and logical operations</p>
                </div>
              )}

              {selectedTool === 'proof' && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold mb-2">Proof Builder</h3>
                  <p className="text-gray-400">Construct formal proofs step by step</p>
                </div>
              )}

              {selectedTool === 'logic-gates' && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">⚡</div>
                  <h3 className="text-xl font-semibold mb-2">Logic Gates Simulator</h3>
                  <p className="text-gray-400">Build and test digital logic circuits</p>
                </div>
              )}
            </div>

            {/* AI Suggestions */}
            <div className="mt-6 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-2xl p-4 border border-pink-500/20">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <h4 className="font-semibold mb-1">AI Suggestion</h4>
                  <p className="text-sm text-gray-400">
                    Try adding a third variable to explore more complex logical relationships!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}