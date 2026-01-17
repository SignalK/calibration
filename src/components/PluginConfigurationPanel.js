import React, { useState } from 'react'
import Chart from './Chart'


export default (props) => {
  const configuration = props.configuration || { calibrations: [] }
  const calibrationsToRender = [...configuration.calibrations]
  calibrationsToRender.push({
    path: '',
    sourceRef: '',
    period: '',
    mappings: []
  })
  return (
    <div>
      {calibrationsToRender.map((calibration, i) =>
        <Calibration
          key={`${i}${Date.now()}`} i={i}
          {...calibration}
          save={(calibration) => {
            const configToSave = { ...configuration }
            configToSave.calibrations[i] = calibration
            props.save(configToSave)
          }}
          delete={() => {
            const configToSave = { ...configuration }
            configToSave.calibrations.splice(i, 1)
            props.save(configToSave)
          }}
        />
      )}
    </div>
  )
}

const labelStyle = {
  lineHeight: '36px'
}

const Calibration = (props) => {
  const [path, setPath] = useState(props.path)
  const [sourceRef, setSourceRef] = useState(props.sourceRef)
  const [period, setPeriod] = useState(props.period)
  const [mappings, setMappings] = useState(props.mappings)

  return (
    <div className="card">
      <div className="card-header">#{props.i + 1}</div>
      <div className="card-body">
        <form>
          <div className="row">
            <div className="col-md-6">
              <FormField
                fieldName='path'
                label='Path'
                value={path}
                setter={setPath}
                text='Signal K path of the data' />
              <FormField
                fieldName='sourceRef'
                label='Source'
                value={sourceRef}
                setter={setSourceRef}
                text='Specify source if needed, leave empty otherwise. Sources are available in Data Browser.' />
              <FormField
                fieldName='period'
                label='Period'
                value={period}
                setter={setPeriod}
                text='If data is periodic, like direction.' />

              <div className="form-group row">
                <div className="col-md-2">
                </div>
                <div className="col-12 col-md-6">
                  <div className="btn-toolbar" style={{ justifyContent: 'space-between' }}>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={(e) => {
                        e.preventDefault()
                        props.save({
                          path,
                          sourceRef,
                          period,
                          mappings
                        })
                      }}
                    >
                      <i className='fa fa-save' /> Save
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={(e) => {
                        e.preventDefault()
                        props.delete()
                      }}>
                      <i className='fa fa-ban' /> Delete
                    </button>
                  </div>
                </div>
              </div>

            </div>
            <div className="col">
              <Chart values={mappings} width={300} height={200} />
              <ValuesTable mappings={mappings} setMappings={setMappings} />
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

const FormField = ({ fieldName, label, value, setter, text }) => (
  <div className="form-group row">
    <div className="col-md-2">
      <label style={labelStyle} htmlFor={fieldName}>{label}</label>
    </div>
    <div className="col-12 col-md-6">
      <input
        type='text'
        className="form-control"
        name={fieldName}
        onChange={e => setter(e.target.value)}
        value={value}
      />
      <small className="form-text text-muted">{text}</small>
    </div>
  </div>
)

const ValuesTable = ({ mappings, setMappings }) => {
  const mappingsWithExtra = [...mappings]
  mappingsWithExtra.push({ in: '', out: '' })
  return (
    <div className="table-responsive">
      <table className="table table-bordered">
        <thead>
          <tr>
            <td>Input</td>
            <td>Output</td>
            <td>Difference</td>
            <td>Delete row</td>
          </tr>
        </thead>
        <tbody>
          {mappingsWithExtra.map((mapping, i) =>
            <Mapping
              key={i}
              setMapping={
                (mapping) => {
                  const newMappings = [...mappings]
                  newMappings[i] = mapping
                  setMappings(newMappings)
                }
              }
              deleteMapping={() => {
                const newMappings = [...mappings]
                newMappings.splice(i, 1)
                setMappings(newMappings)
              }}
              canDelete={i < mappings.length}
              {...mapping}
            />)}
        </tbody>
      </table>
    </div>
  )
}

const Mapping = (props) => (
  <tr style={{ lineHeight: '0px' }}>
    <td style={{ padding: '0px' }}>
      <input
        type='number'
        className="form-control"
        name='in'
        onChange={
          (e) => { props.setMapping({ in: Number(e.target.value), out: props.out }) }
        }
        value={props.in}
      />
    </td>
    <td style={{ padding: '0px' }}>
      <input
        type='number'
        className="form-control"
        name='out'
        onChange={
          (e) => { props.setMapping({ in: props.in, out: Number(e.target.value) }) }
        }
        value={props.out}
      />
    </td>
    <td style={{ padding: '0px' }}>
      <input
        type='number'
        className="form-control"
        name='diff'
        value={props.out - props.in}
        disabled={true}
      />
    </td>
    <td style={{
      padding: '0px', textAlign: 'center',
      verticalAlign: 'middle'
    }}>
      {props.canDelete && <i
        className='fas fa-trash'
        onClick={() => { props.deleteMapping() }}
      />}
    </td>
  </tr>
)
