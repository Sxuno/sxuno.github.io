**Columns:** `ID | Name | Wire Type | Payload / Meaning | Status`

**Status is based on the uploaded parser switches**, not on whether a field exists in the ONNX schema:
- `Handled` — a parser case exists for this field.
- `Recognized` — a parser case exists, but the field is not decoded according to its actual message schema.
- `Missing` — no parser case exists yet.
- `Not checked` — schema field listed for reference; not currently part of the parser's implemented traversal.

Wire types:
- `0` = VARINT
- `1` = FIXED64
- `2` = LEN_DELIMITED
- `5` = FIXED32

For `LEN_DELIMITED`, the payload column distinguishes string/bytes, nested message, or packed scalar data.

---

## ModelProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | ir_version | 0 (VARINT) | int64 — ONNX IR version | Handled |
| 2 | producer_name | 2 (LEN_DELIMITED) | string — exporter/framework name | Handled |
| 3 | producer_version | 2 (LEN_DELIMITED) | string — exporter/framework version | Handled |
| 4 | domain | 2 (LEN_DELIMITED) | string — model namespace/domain | Missing |
| 5 | model_version | 0 (VARINT) | int64 — model version | Recognized |
| 6 | doc_string | 2 (LEN_DELIMITED) | string — model documentation | Missing |
| 7 | graph | 2 (LEN_DELIMITED) | GraphProto — model graph | Recognized |
| 8 | opset_import (repeated) | 2 (LEN_DELIMITED) | OperatorSetIdProto — imported operator domain/version | Recognized only as empty case |
| 14 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — metadata key/value | Missing |
| 20 | training_info (repeated) | 2 (LEN_DELIMITED) | TrainingInfoProto — training initialization/algorithm graphs and bindings | Missing |
| 25 | functions (repeated) | 2 (LEN_DELIMITED) | FunctionProto — model-local function definitions | Missing |
| 26 | configuration (repeated) | 2 (LEN_DELIMITED) | DeviceConfigurationProto — multi-device configuration | Missing |

## GraphProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | node (repeated) | 2 (LEN_DELIMITED) | NodeProto — graph operation/node | Recognized |
| 2 | name | 2 (LEN_DELIMITED) | string — graph name | Handled |
| 5 | initializer (repeated) | 2 (LEN_DELIMITED) | TensorProto — dense initializer tensor | Recognized |
| 10 | doc_string | 2 (LEN_DELIMITED) | string — graph documentation | Missing |
| 11 | input (repeated) | 2 (LEN_DELIMITED) | ValueInfoProto — graph input name/type/shape | Recognized only as raw text |
| 12 | output (repeated) | 2 (LEN_DELIMITED) | ValueInfoProto — graph output name/type/shape | Recognized only as raw text |
| 13 | value_info (repeated) | 2 (LEN_DELIMITED) | ValueInfoProto — intermediate value type/shape information | Recognized only as raw text |
| 14 | quantization_annotation (repeated) | 2 (LEN_DELIMITED) | TensorAnnotation — tensor-to-quantization-parameter mapping | Missing |
| 15 | sparse_initializer (repeated) | 2 (LEN_DELIMITED) | SparseTensorProto — sparse initializer | Missing |
| 16 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — metadata key/value | Recognized only as raw text |

## NodeProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | input (repeated) | 2 (LEN_DELIMITED) | string — input value name | Recognized |
| 2 | output (repeated) | 2 (LEN_DELIMITED) | string — output value name | Recognized |
| 3 | name | 2 (LEN_DELIMITED) | string — node instance name | Recognized |
| 4 | op_type | 2 (LEN_DELIMITED) | string — operator type/name | Recognized |
| 5 | attribute (repeated) | 2 (LEN_DELIMITED) | AttributeProto — node attributes | Recognized; nested message not decoded |
| 6 | doc_string | 2 (LEN_DELIMITED) | string — node documentation | Missing |
| 7 | domain | 2 (LEN_DELIMITED) | string — operator domain | Recognized |
| 8 | overload | 2 (LEN_DELIMITED) | string — model-local function overload identifier | Missing |
| 9 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — metadata key/value | Missing |
| 10 | device_configurations (repeated) | 2 (LEN_DELIMITED) | NodeDeviceConfigurationProto — per-node device/sharding configuration | Missing |

## AttributeProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | name | 2 (LEN_DELIMITED) | string — attribute name | Identified in notes |
| 2 | f | 5 (FIXED32) | float — scalar float value | Missing |
| 3 | i | 0 (VARINT) | int64 — scalar integer value | Missing |
| 4 | s | 2 (LEN_DELIMITED) | bytes — UTF-8 string value | Missing |
| 5 | t | 2 (LEN_DELIMITED) | TensorProto — tensor value | Missing |
| 6 | g | 2 (LEN_DELIMITED) | GraphProto — graph value | Missing |
| 7 | floats (repeated) | 2 (LEN_DELIMITED) | packed float values (or unpacked FIXED32 occurrences) | Missing |
| 8 | ints (repeated) | 2 (LEN_DELIMITED) | packed int64 varints (or unpacked VARINT occurrences) | Missing |
| 9 | strings (repeated) | 2 (LEN_DELIMITED) | repeated bytes — UTF-8 string values | Missing |
| 10 | tensors (repeated) | 2 (LEN_DELIMITED) | TensorProto — repeated tensor values | Missing |
| 11 | graphs (repeated) | 2 (LEN_DELIMITED) | GraphProto — repeated graph values | Missing |
| 12 | v (reserved/deprecated) | — | Deprecated ValueProto field; reserved, do not parse | Reserved |
| 13 | doc_string | 2 (LEN_DELIMITED) | string — attribute documentation | Missing |
| 14 | tp | 2 (LEN_DELIMITED) | TypeProto — type value | Missing |
| 15 | type_protos (repeated) | 2 (LEN_DELIMITED) | TypeProto — repeated type values | Missing |
| 16–19 | reserved | — | Reserved field numbers | Reserved |
| 20 | type | 0 (VARINT) | AttributeType enum — identifies which value field is active | Missing |
| 21 | ref_attr_name | 2 (LEN_DELIMITED) | string — reference to an attribute in the parent function | Missing |
| 22 | sparse_tensor | 2 (LEN_DELIMITED) | SparseTensorProto — sparse tensor value | Missing |
| 23 | sparse_tensors (repeated) | 2 (LEN_DELIMITED) | SparseTensorProto — repeated sparse tensor values | Missing |

## TensorProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | dims (repeated) | 0 (VARINT) | int64 values — tensor dimensions; may also use packed LEN_DELIMITED encoding | Recognized |
| 2 | data_type | 0 (VARINT) | int32 enum — TensorProto.DataType | Recognized only as skipped payload |
| 3 | segment | 2 (LEN_DELIMITED) | TensorProto.Segment — begin/end range | Missing |
| 4 | float_data (repeated) | 5 (FIXED32) | packed/unpacked float values | Missing |
| 5 | int32_data (repeated) | 0 (VARINT) | packed/unpacked int32 values | Missing |
| 6 | string_data (repeated) | 2 (LEN_DELIMITED) | bytes — UTF-8 tensor elements | Missing |
| 7 | int64_data (repeated) | 0 (VARINT) | packed/unpacked int64 values | Missing |
| 8 | name | 2 (LEN_DELIMITED) | string — tensor name | Recognized only as skipped payload |
| 9 | raw_data | 2 (LEN_DELIMITED) | bytes — raw tensor storage | Recognized; intentionally skipped in notes |
| 10 | double_data (repeated) | 1 (FIXED64) | packed/unpacked double values | Missing |
| 11 | uint64_data (repeated) | 0 (VARINT) | packed/unpacked uint64 values | Missing |
| 12 | doc_string | 2 (LEN_DELIMITED) | string — tensor documentation | Missing |
| 13 | external_data (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — external tensor data key/value | Recognized only as skipped payload |
| 14 | data_location | 0 (VARINT) | DataLocation enum — DEFAULT or EXTERNAL | Recognized only as skipped payload |
| 16 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — tensor metadata | Missing |

## TensorProto.Segment

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | begin | 0 (VARINT) | int64 — segment start | Missing |
| 2 | end | 0 (VARINT) | int64 — segment end | Missing |

## ValueInfoProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | name | 2 (LEN_DELIMITED) | string — value/tensor name | Missing |
| 2 | type | 2 (LEN_DELIMITED) | TypeProto — value type and shape | Missing |
| 3 | doc_string | 2 (LEN_DELIMITED) | string — value documentation | Missing |
| 4 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — metadata key/value | Missing |

## TypeProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | tensor_type | 2 (LEN_DELIMITED) | TypeProto.Tensor — tensor element type and shape | Missing |
| 4 | sequence_type | 2 (LEN_DELIMITED) | TypeProto.Sequence — sequence element type | Missing |
| 5 | map_type | 2 (LEN_DELIMITED) | TypeProto.Map — map key/value types | Missing |
| 6 | denotation | 2 (LEN_DELIMITED) | string — type denotation | Missing |
| 7 | opaque_type | 2 (LEN_DELIMITED) | TypeProto.Opaque — opaque type domain/name | Missing |
| 8 | sparse_tensor_type | 2 (LEN_DELIMITED) | TypeProto.SparseTensor — sparse tensor element type/shape | Missing |
| 9 | optional_type | 2 (LEN_DELIMITED) | TypeProto.Optional — optional element type | Missing |

## TypeProto.Tensor

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | elem_type | 0 (VARINT) | int32 enum — TensorProto.DataType | Missing |
| 2 | shape | 2 (LEN_DELIMITED) | TensorShapeProto — tensor dimensions | Missing |

## TypeProto.Sequence

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | elem_type | 2 (LEN_DELIMITED) | TypeProto — sequence element type | Missing |

## TypeProto.Map

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | key_type | 0 (VARINT) | int32 enum — map key data type | Missing |
| 2 | value_type | 2 (LEN_DELIMITED) | TypeProto — map value type | Missing |

## TypeProto.Optional

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | elem_type | 2 (LEN_DELIMITED) | TypeProto — wrapped element type | Missing |

## TypeProto.SparseTensor

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | elem_type | 0 (VARINT) | int32 enum — TensorProto.DataType | Missing |
| 2 | shape | 2 (LEN_DELIMITED) | TensorShapeProto — sparse tensor dimensions | Missing |

## TypeProto.Opaque

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | domain | 2 (LEN_DELIMITED) | string — opaque type domain | Missing |
| 2 | name | 2 (LEN_DELIMITED) | string — opaque type name | Missing |
| 3 | parameters (reserved) | — | Deprecated/reserved field | Reserved |

## TensorShapeProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | dim (repeated) | 2 (LEN_DELIMITED) | TensorShapeProto.Dimension — one dimension entry | Missing |

## TensorShapeProto.Dimension

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | dim_value | 0 (VARINT) | int64 — concrete dimension size | Missing |
| 2 | dim_param | 2 (LEN_DELIMITED) | string — symbolic/unknown dimension name | Missing |
| 3 | denotation | 2 (LEN_DELIMITED) | string — dimension semantic label | Missing |

## SparseTensorProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | values | 2 (LEN_DELIMITED) | TensorProto — non-default sparse values | Missing |
| 2 | indices | 2 (LEN_DELIMITED) | TensorProto — sparse element indices | Missing |
| 3 | dims (repeated) | 0 (VARINT) | int64 values — dense tensor shape; may also use packed LEN_DELIMITED encoding | Missing |

## StringStringEntryProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | key | 2 (LEN_DELIMITED) | string — metadata/external-data key | Missing |
| 2 | value | 2 (LEN_DELIMITED) | string — metadata/external-data value | Missing |

## TensorAnnotation

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | tensor_name | 2 (LEN_DELIMITED) | string — annotated tensor name | Missing |
| 2 | quant_parameter_tensor_names (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — quantization parameter name mapping | Missing |

## OperatorSetIdProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | domain | 2 (LEN_DELIMITED) | string — operator-set domain | Missing |
| 2 | version | 0 (VARINT) | int64 — imported operator-set version | Missing |

## FunctionProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | name | 2 (LEN_DELIMITED) | string — function name | Missing |
| 4 | input (repeated) | 2 (LEN_DELIMITED) | string — function input names | Missing |
| 5 | output (repeated) | 2 (LEN_DELIMITED) | string — function output names | Missing |
| 6 | attribute (repeated) | 2 (LEN_DELIMITED) | string — function attribute parameter names | Missing |
| 7 | node (repeated) | 2 (LEN_DELIMITED) | NodeProto — function body nodes | Missing |
| 8 | doc_string | 2 (LEN_DELIMITED) | string — function documentation | Missing |
| 9 | opset_import (repeated) | 2 (LEN_DELIMITED) | OperatorSetIdProto — function operator sets | Missing |
| 10 | domain | 2 (LEN_DELIMITED) | string — function domain | Missing |
| 11 | attribute_proto (repeated) | 2 (LEN_DELIMITED) | AttributeProto — default attribute values | Missing |
| 12 | value_info (repeated) | 2 (LEN_DELIMITED) | ValueInfoProto — function value type/shape information | Missing |
| 13 | overload | 2 (LEN_DELIMITED) | string — function overload identifier | Missing |
| 14 | metadata_props (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — function metadata | Missing |

## TrainingInfoProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | initialization | 2 (LEN_DELIMITED) | GraphProto — initialization graph | Missing |
| 2 | algorithm | 2 (LEN_DELIMITED) | GraphProto — training algorithm graph | Missing |
| 3 | initialization_binding (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — initialization output to initializer mapping | Missing |
| 4 | update_binding (repeated) | 2 (LEN_DELIMITED) | StringStringEntryProto — algorithm output to mutable initializer mapping | Missing |

## DeviceConfigurationProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | name | 2 (LEN_DELIMITED) | string — device configuration identifier | Missing |
| 2 | num_devices | 0 (VARINT) | int32 — number of devices | Missing |
| 3 | device (repeated) | 2 (LEN_DELIMITED) | string — device names | Missing |

## NodeDeviceConfigurationProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | configuration_id | 2 (LEN_DELIMITED) | string — references DeviceConfigurationProto.name | Missing |
| 2 | sharding_spec (repeated) | 2 (LEN_DELIMITED) | ShardingSpecProto — tensor sharding description | Missing |
| 3 | pipeline_stage | 0 (VARINT) | int32 — pipeline stage index | Missing |

## ShardingSpecProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | tensor_name | 2 (LEN_DELIMITED) | string — tensor being sharded | Missing |
| 2 | dim (repeated) | 2 (LEN_DELIMITED) | ShardedDimProto — sharding description per dimension | Missing |

## ShardedDimProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | axis | 0 (VARINT) | int64 — tensor dimension/axis | Missing |
| 2 | simple_sharding | 2 (LEN_DELIMITED) | SimpleShardedDimProto — simple partitioning description | Missing |
| 3 | same dimensión (reserved/verify schema) | — | Not listed as an active field here | Not checked |

## SimpleShardedDimProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | dim_value | 0 (VARINT) | int64 — size/value used by simple sharding | Missing |
| 2 | num_shards | 0 (VARINT) | int64 — number of shards | Missing |

## IntIntListEntryProto

| ID | Name | Wire Type | Payload / Meaning | Status |
|---:|---|---|---|---|
| 1 | key | 0 (VARINT) | int64 — integer key | Missing |
| 2 | value (repeated) | 0 (VARINT) | int64 values — integer list | Missing |
```
1. TensorProto.DataType (Used in TensorProto.data_type = field 2, and TypeProto.Tensor.elem_type = field 1)  
	• 0: 'UNDEFINED'  
	• 1: 'FLOAT' (float32)  
	• 2: 'UINT8'  
	• 3: 'INT8'  
	• 4: 'UINT16'  
	• 5: 'INT16'  
	• 6: 'INT32'  
	• 7: 'INT64'  
	• 8: 'STRING'  
	• 9: 'BOOL'  
	• 10: 'FLOAT16'  
	• 11: 'DOUBLE' (float64)  
	• 12: 'UINT32'  
	• 13: 'UINT64'  
	• 14: 'COMPLEX64'  
	• 15: 'COMPLEX128'  
	• 16: 'BFLOAT16'  
	• (17–24 cover newer FP8 / INT4 / UINT4 types in recent ONNX opsets)  
2. AttributeProto.AttributeType (Used in AttributeProto.type = field 20)  
	• 0: 'UNDEFINED'
	• 1: 'FLOAT', 2: 'INT', 3: 'STRING', 4: 'TENSOR', 5: 'GRAPH', 11: 'SPARSE_TENSOR', 13: 'TYPE_PROTO'
	• 6: 'FLOATS', 7: 'INTS', 8: 'STRINGS', 9: 'TENSORS', 10: 'GRAPHS', 12: 'SPARSE_TENSORS', 14: 'TYPE_PROTOS'
3. TensorProto.DataLocation (Used in TensorProto.data_location = field 14, tells you if weights live inline or in an external .bin file)
	• 0: 'DEFAULT' (inline in the proto)
	• 1: 'EXTERNAL' (stored in external_data key-value pairs)
```
---