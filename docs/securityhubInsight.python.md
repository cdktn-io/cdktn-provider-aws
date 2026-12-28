# `securityhubInsight` Submodule <a name="`securityhubInsight` Submodule" id="@cdktn/provider-aws.securityhubInsight"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### SecurityhubInsight <a name="SecurityhubInsight" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable, cdktn.ITerraformResource, cdktn.ITerraformDependable, cdktn.ITerraformAddressable, cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight | aws_securityhub_insight}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsight(
  scope: Construct,
  id: str,
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  filters: SecurityhubInsightFilters,
  group_by_attribute: str,
  name: str,
  id: str = None,
  region: str = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | filters block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.groupByAttribute">group_by_attribute</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute \| SecurityhubInsight#group_by_attribute}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name \| SecurityhubInsight#name}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id \| SecurityhubInsight#id}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.connection"></a>

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.count"></a>

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.dependsOn"></a>

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.forEach"></a>

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.lifecycle"></a>

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.provisioners"></a>

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.filters"></a>

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

filters block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `group_by_attribute`<sup>Required</sup> <a name="group_by_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.groupByAttribute"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}.

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.name"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.id"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.Initializer.parameter.region"></a>

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn">add_depends_on</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget">add_move_target</a></code> | Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.hasResourceMove">has_resource_move</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom">import_from</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn">instance_fqn</a></code> | Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId">move_from_id</a></code> | Move the resource corresponding to "id" to this resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo">move_to</a></code> | Moves this resource to the target resource given by moveTarget. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId">move_to_id</a></code> | Moves this resource to the resource corresponding to "id". |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters">put_filters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetRegion">reset_region</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `add_depends_on` <a name="add_depends_on" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn"></a>

```python
def add_depends_on(
  dependency: ITerraformDependable
) -> None
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addDependsOn.parameter.dependency"></a>

- *Type:* cdktn.ITerraformDependable

---

##### `add_move_target` <a name="add_move_target" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget"></a>

```python
def add_move_target(
  move_target: str
) -> None
```

Adds a user defined moveTarget string to this resource to be later used in .moveTo(moveTarget) to resolve the location of the move.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.addMoveTarget.parameter.moveTarget"></a>

- *Type:* str

The string move target that will correspond to this resource.

---

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `has_resource_move` <a name="has_resource_move" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.hasResourceMove"></a>

```python
def has_resource_move() -> TerraformResourceMoveByTarget | TerraformResourceMoveById
```

##### `import_from` <a name="import_from" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom"></a>

```python
def import_from(
  id: str,
  provider: TerraformProvider = None
) -> None
```

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom.parameter.id"></a>

- *Type:* str

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.importFrom.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

---

##### `instance_fqn` <a name="instance_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn"></a>

```python
def instance_fqn(
  key: str | typing.Union[int, float]
) -> str
```

Address of one instance of this resource when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.instanceFqn.parameter.key"></a>

- *Type:* str | typing.Union[int, float]

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `type.id[<expression>]`

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `move_from_id` <a name="move_from_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId"></a>

```python
def move_from_id(
  id: str
) -> None
```

Move the resource corresponding to "id" to this resource.

Note that the resource being moved from must be marked as moved using its instance function.

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveFromId.parameter.id"></a>

- *Type:* str

Full id of resource being moved from, e.g. "aws_s3_bucket.example".

---

##### `move_to` <a name="move_to" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo"></a>

```python
def move_to(
  move_target: str,
  index: str | typing.Union[int, float] = None
) -> None
```

Moves this resource to the target resource given by moveTarget.

###### `move_target`<sup>Required</sup> <a name="move_target" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo.parameter.moveTarget"></a>

- *Type:* str

The previously set user defined string set by .addMoveTarget() corresponding to the resource to move to.

---

###### `index`<sup>Optional</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveTo.parameter.index"></a>

- *Type:* str | typing.Union[int, float]

Optional The index corresponding to the key the resource is to appear in the foreach of a resource to move to.

---

##### `move_to_id` <a name="move_to_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId"></a>

```python
def move_to_id(
  id: str
) -> None
```

Moves this resource to the resource corresponding to "id".

###### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.moveToId.parameter.id"></a>

- *Type:* str

Full id of resource to move to, e.g. "aws_s3_bucket.example".

---

##### `put_filters` <a name="put_filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters"></a>

```python
def put_filters(
  aws_account_id: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountId] = None,
  aws_account_name: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountName] = None,
  company_name: IResolvable | typing.List[SecurityhubInsightFiltersCompanyName] = None,
  compliance_associated_standards_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceAssociatedStandardsId] = None,
  compliance_security_control_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlId] = None,
  compliance_security_control_parameters_name: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersName] = None,
  compliance_security_control_parameters_value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersValue] = None,
  compliance_status: IResolvable | typing.List[SecurityhubInsightFiltersComplianceStatus] = None,
  confidence: IResolvable | typing.List[SecurityhubInsightFiltersConfidence] = None,
  created_at: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt] = None,
  criticality: IResolvable | typing.List[SecurityhubInsightFiltersCriticality] = None,
  description: IResolvable | typing.List[SecurityhubInsightFiltersDescription] = None,
  finding_provider_fields_confidence: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsConfidence] = None,
  finding_provider_fields_criticality: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsCriticality] = None,
  finding_provider_fields_related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId] = None,
  finding_provider_fields_related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn] = None,
  finding_provider_fields_severity_label: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel] = None,
  finding_provider_fields_severity_original: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal] = None,
  finding_provider_fields_types: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsTypes] = None,
  first_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersFirstObservedAt] = None,
  generator_id: IResolvable | typing.List[SecurityhubInsightFiltersGeneratorId] = None,
  id: IResolvable | typing.List[SecurityhubInsightFiltersId] = None,
  keyword: IResolvable | typing.List[SecurityhubInsightFiltersKeyword] = None,
  last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersLastObservedAt] = None,
  malware_name: IResolvable | typing.List[SecurityhubInsightFiltersMalwareName] = None,
  malware_path: IResolvable | typing.List[SecurityhubInsightFiltersMalwarePath] = None,
  malware_state: IResolvable | typing.List[SecurityhubInsightFiltersMalwareState] = None,
  malware_type: IResolvable | typing.List[SecurityhubInsightFiltersMalwareType] = None,
  network_destination_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationDomain] = None,
  network_destination_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv4] = None,
  network_destination_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv6] = None,
  network_destination_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationPort] = None,
  network_direction: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDirection] = None,
  network_protocol: IResolvable | typing.List[SecurityhubInsightFiltersNetworkProtocol] = None,
  network_source_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceDomain] = None,
  network_source_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4] = None,
  network_source_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv6] = None,
  network_source_mac: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceMac] = None,
  network_source_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourcePort] = None,
  note_text: IResolvable | typing.List[SecurityhubInsightFiltersNoteText] = None,
  note_updated_at: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedAt] = None,
  note_updated_by: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedBy] = None,
  process_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessLaunchedAt] = None,
  process_name: IResolvable | typing.List[SecurityhubInsightFiltersProcessName] = None,
  process_parent_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessParentPid] = None,
  process_path: IResolvable | typing.List[SecurityhubInsightFiltersProcessPath] = None,
  process_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessPid] = None,
  process_terminated_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessTerminatedAt] = None,
  product_arn: IResolvable | typing.List[SecurityhubInsightFiltersProductArn] = None,
  product_fields: IResolvable | typing.List[SecurityhubInsightFiltersProductFields] = None,
  product_name: IResolvable | typing.List[SecurityhubInsightFiltersProductName] = None,
  recommendation_text: IResolvable | typing.List[SecurityhubInsightFiltersRecommendationText] = None,
  record_state: IResolvable | typing.List[SecurityhubInsightFiltersRecordState] = None,
  related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsId] = None,
  related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsProductArn] = None,
  resource_aws_ec2_instance_iam_instance_profile_arn: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn] = None,
  resource_aws_ec2_instance_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceImageId] = None,
  resource_aws_ec2_instance_ipv4_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses] = None,
  resource_aws_ec2_instance_ipv6_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses] = None,
  resource_aws_ec2_instance_key_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName] = None,
  resource_aws_ec2_instance_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt] = None,
  resource_aws_ec2_instance_subnet_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId] = None,
  resource_aws_ec2_instance_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceType] = None,
  resource_aws_ec2_instance_vpc_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId] = None,
  resource_aws_iam_access_key_created_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt] = None,
  resource_aws_iam_access_key_status: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus] = None,
  resource_aws_iam_access_key_user_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName] = None,
  resource_aws_s3_bucket_owner_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerId] = None,
  resource_aws_s3_bucket_owner_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerName] = None,
  resource_container_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageId] = None,
  resource_container_image_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageName] = None,
  resource_container_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerLaunchedAt] = None,
  resource_container_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerName] = None,
  resource_details_other: IResolvable | typing.List[SecurityhubInsightFiltersResourceDetailsOther] = None,
  resource_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceId] = None,
  resource_partition: IResolvable | typing.List[SecurityhubInsightFiltersResourcePartition] = None,
  resource_region: IResolvable | typing.List[SecurityhubInsightFiltersResourceRegion] = None,
  resource_tags: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags] = None,
  resource_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceType] = None,
  severity_label: IResolvable | typing.List[SecurityhubInsightFiltersSeverityLabel] = None,
  source_url: IResolvable | typing.List[SecurityhubInsightFiltersSourceUrl] = None,
  threat_intel_indicator_category: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorCategory] = None,
  threat_intel_indicator_last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt] = None,
  threat_intel_indicator_source: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSource] = None,
  threat_intel_indicator_source_url: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl] = None,
  threat_intel_indicator_type: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorType] = None,
  threat_intel_indicator_value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorValue] = None,
  title: IResolvable | typing.List[SecurityhubInsightFiltersTitle] = None,
  type: IResolvable | typing.List[SecurityhubInsightFiltersType] = None,
  updated_at: IResolvable | typing.List[SecurityhubInsightFiltersUpdatedAt] = None,
  user_defined_values: IResolvable | typing.List[SecurityhubInsightFiltersUserDefinedValues] = None,
  verification_state: IResolvable | typing.List[SecurityhubInsightFiltersVerificationState] = None,
  workflow_status: IResolvable | typing.List[SecurityhubInsightFiltersWorkflowStatus] = None
) -> None
```

###### `aws_account_id`<sup>Optional</sup> <a name="aws_account_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.awsAccountId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]

aws_account_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

###### `aws_account_name`<sup>Optional</sup> <a name="aws_account_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.awsAccountName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]

aws_account_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

###### `company_name`<sup>Optional</sup> <a name="company_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.companyName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]

company_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

###### `compliance_associated_standards_id`<sup>Optional</sup> <a name="compliance_associated_standards_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.complianceAssociatedStandardsId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]

compliance_associated_standards_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

###### `compliance_security_control_id`<sup>Optional</sup> <a name="compliance_security_control_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.complianceSecurityControlId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]

compliance_security_control_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

###### `compliance_security_control_parameters_name`<sup>Optional</sup> <a name="compliance_security_control_parameters_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.complianceSecurityControlParametersName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]

compliance_security_control_parameters_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

###### `compliance_security_control_parameters_value`<sup>Optional</sup> <a name="compliance_security_control_parameters_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.complianceSecurityControlParametersValue"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]

compliance_security_control_parameters_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

###### `compliance_status`<sup>Optional</sup> <a name="compliance_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.complianceStatus"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]

compliance_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

###### `confidence`<sup>Optional</sup> <a name="confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.confidence"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]

confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

###### `created_at`<sup>Optional</sup> <a name="created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.createdAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]

created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

###### `criticality`<sup>Optional</sup> <a name="criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.criticality"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]

criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

###### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.description"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]

description block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

###### `finding_provider_fields_confidence`<sup>Optional</sup> <a name="finding_provider_fields_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsConfidence"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]

finding_provider_fields_confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

###### `finding_provider_fields_criticality`<sup>Optional</sup> <a name="finding_provider_fields_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsCriticality"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]

finding_provider_fields_criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

###### `finding_provider_fields_related_findings_id`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsRelatedFindingsId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]

finding_provider_fields_related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

###### `finding_provider_fields_related_findings_product_arn`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsRelatedFindingsProductArn"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]

finding_provider_fields_related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

###### `finding_provider_fields_severity_label`<sup>Optional</sup> <a name="finding_provider_fields_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsSeverityLabel"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]

finding_provider_fields_severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

###### `finding_provider_fields_severity_original`<sup>Optional</sup> <a name="finding_provider_fields_severity_original" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsSeverityOriginal"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]

finding_provider_fields_severity_original block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

###### `finding_provider_fields_types`<sup>Optional</sup> <a name="finding_provider_fields_types" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.findingProviderFieldsTypes"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]

finding_provider_fields_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

###### `first_observed_at`<sup>Optional</sup> <a name="first_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.firstObservedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]

first_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

###### `generator_id`<sup>Optional</sup> <a name="generator_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.generatorId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]

generator_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

###### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.id"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]

id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

###### `keyword`<sup>Optional</sup> <a name="keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.keyword"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]

keyword block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

###### `last_observed_at`<sup>Optional</sup> <a name="last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.lastObservedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]

last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

###### `malware_name`<sup>Optional</sup> <a name="malware_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.malwareName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]

malware_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

###### `malware_path`<sup>Optional</sup> <a name="malware_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.malwarePath"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]

malware_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

###### `malware_state`<sup>Optional</sup> <a name="malware_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.malwareState"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]

malware_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

###### `malware_type`<sup>Optional</sup> <a name="malware_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.malwareType"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]

malware_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

###### `network_destination_domain`<sup>Optional</sup> <a name="network_destination_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkDestinationDomain"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]

network_destination_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

###### `network_destination_ipv4`<sup>Optional</sup> <a name="network_destination_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkDestinationIpv4"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]

network_destination_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv4 | SecurityhubInsight#network_destination_ipv4}

---

###### `network_destination_ipv6`<sup>Optional</sup> <a name="network_destination_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkDestinationIpv6"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]

network_destination_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv6 | SecurityhubInsight#network_destination_ipv6}

---

###### `network_destination_port`<sup>Optional</sup> <a name="network_destination_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkDestinationPort"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]

network_destination_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

###### `network_direction`<sup>Optional</sup> <a name="network_direction" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkDirection"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]

network_direction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

###### `network_protocol`<sup>Optional</sup> <a name="network_protocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkProtocol"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]

network_protocol block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

###### `network_source_domain`<sup>Optional</sup> <a name="network_source_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkSourceDomain"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]

network_source_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

###### `network_source_ipv4`<sup>Optional</sup> <a name="network_source_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkSourceIpv4"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]

network_source_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv4 | SecurityhubInsight#network_source_ipv4}

---

###### `network_source_ipv6`<sup>Optional</sup> <a name="network_source_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkSourceIpv6"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]

network_source_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv6 | SecurityhubInsight#network_source_ipv6}

---

###### `network_source_mac`<sup>Optional</sup> <a name="network_source_mac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkSourceMac"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]

network_source_mac block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

###### `network_source_port`<sup>Optional</sup> <a name="network_source_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.networkSourcePort"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]

network_source_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

###### `note_text`<sup>Optional</sup> <a name="note_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.noteText"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]

note_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

###### `note_updated_at`<sup>Optional</sup> <a name="note_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.noteUpdatedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]

note_updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

###### `note_updated_by`<sup>Optional</sup> <a name="note_updated_by" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.noteUpdatedBy"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]

note_updated_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

###### `process_launched_at`<sup>Optional</sup> <a name="process_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processLaunchedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]

process_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

###### `process_name`<sup>Optional</sup> <a name="process_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]

process_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

###### `process_parent_pid`<sup>Optional</sup> <a name="process_parent_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processParentPid"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]

process_parent_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

###### `process_path`<sup>Optional</sup> <a name="process_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processPath"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]

process_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

###### `process_pid`<sup>Optional</sup> <a name="process_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processPid"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]

process_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

###### `process_terminated_at`<sup>Optional</sup> <a name="process_terminated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.processTerminatedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]

process_terminated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

###### `product_arn`<sup>Optional</sup> <a name="product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.productArn"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]

product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

###### `product_fields`<sup>Optional</sup> <a name="product_fields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.productFields"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]

product_fields block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

###### `product_name`<sup>Optional</sup> <a name="product_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.productName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]

product_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

###### `recommendation_text`<sup>Optional</sup> <a name="recommendation_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.recommendationText"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]

recommendation_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

###### `record_state`<sup>Optional</sup> <a name="record_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.recordState"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]

record_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

###### `related_findings_id`<sup>Optional</sup> <a name="related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.relatedFindingsId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]

related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

###### `related_findings_product_arn`<sup>Optional</sup> <a name="related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.relatedFindingsProductArn"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]

related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

###### `resource_aws_ec2_instance_iam_instance_profile_arn`<sup>Optional</sup> <a name="resource_aws_ec2_instance_iam_instance_profile_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]

resource_aws_ec2_instance_iam_instance_profile_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec2_instance_iam_instance_profile_arn}

---

###### `resource_aws_ec2_instance_image_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceImageId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]

resource_aws_ec2_instance_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_image_id | SecurityhubInsight#resource_aws_ec2_instance_image_id}

---

###### `resource_aws_ec2_instance_ipv4_addresses`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv4_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceIpv4Addresses"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]

resource_aws_ec2_instance_ipv4_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv4_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv4_addresses}

---

###### `resource_aws_ec2_instance_ipv6_addresses`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv6_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceIpv6Addresses"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]

resource_aws_ec2_instance_ipv6_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv6_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv6_addresses}

---

###### `resource_aws_ec2_instance_key_name`<sup>Optional</sup> <a name="resource_aws_ec2_instance_key_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceKeyName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]

resource_aws_ec2_instance_key_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_key_name | SecurityhubInsight#resource_aws_ec2_instance_key_name}

---

###### `resource_aws_ec2_instance_launched_at`<sup>Optional</sup> <a name="resource_aws_ec2_instance_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceLaunchedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]

resource_aws_ec2_instance_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_launched_at | SecurityhubInsight#resource_aws_ec2_instance_launched_at}

---

###### `resource_aws_ec2_instance_subnet_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_subnet_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceSubnetId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]

resource_aws_ec2_instance_subnet_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_subnet_id | SecurityhubInsight#resource_aws_ec2_instance_subnet_id}

---

###### `resource_aws_ec2_instance_type`<sup>Optional</sup> <a name="resource_aws_ec2_instance_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceType"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]

resource_aws_ec2_instance_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_type | SecurityhubInsight#resource_aws_ec2_instance_type}

---

###### `resource_aws_ec2_instance_vpc_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_vpc_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsEc2InstanceVpcId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]

resource_aws_ec2_instance_vpc_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_vpc_id | SecurityhubInsight#resource_aws_ec2_instance_vpc_id}

---

###### `resource_aws_iam_access_key_created_at`<sup>Optional</sup> <a name="resource_aws_iam_access_key_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsIamAccessKeyCreatedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]

resource_aws_iam_access_key_created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

###### `resource_aws_iam_access_key_status`<sup>Optional</sup> <a name="resource_aws_iam_access_key_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsIamAccessKeyStatus"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]

resource_aws_iam_access_key_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

###### `resource_aws_iam_access_key_user_name`<sup>Optional</sup> <a name="resource_aws_iam_access_key_user_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsIamAccessKeyUserName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]

resource_aws_iam_access_key_user_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

###### `resource_aws_s3_bucket_owner_id`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsS3BucketOwnerId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]

resource_aws_s3_bucket_owner_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

###### `resource_aws_s3_bucket_owner_name`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceAwsS3BucketOwnerName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]

resource_aws_s3_bucket_owner_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

###### `resource_container_image_id`<sup>Optional</sup> <a name="resource_container_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceContainerImageId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]

resource_container_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

###### `resource_container_image_name`<sup>Optional</sup> <a name="resource_container_image_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceContainerImageName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]

resource_container_image_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

###### `resource_container_launched_at`<sup>Optional</sup> <a name="resource_container_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceContainerLaunchedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]

resource_container_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

###### `resource_container_name`<sup>Optional</sup> <a name="resource_container_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceContainerName"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]

resource_container_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

###### `resource_details_other`<sup>Optional</sup> <a name="resource_details_other" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceDetailsOther"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]

resource_details_other block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

###### `resource_id`<sup>Optional</sup> <a name="resource_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceId"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]

resource_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

###### `resource_partition`<sup>Optional</sup> <a name="resource_partition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourcePartition"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]

resource_partition block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

###### `resource_region`<sup>Optional</sup> <a name="resource_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceRegion"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]

resource_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

###### `resource_tags`<sup>Optional</sup> <a name="resource_tags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceTags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]

resource_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

###### `resource_type`<sup>Optional</sup> <a name="resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.resourceType"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]

resource_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

###### `severity_label`<sup>Optional</sup> <a name="severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.severityLabel"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]

severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

###### `source_url`<sup>Optional</sup> <a name="source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.sourceUrl"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]

source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

###### `threat_intel_indicator_category`<sup>Optional</sup> <a name="threat_intel_indicator_category" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorCategory"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]

threat_intel_indicator_category block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

###### `threat_intel_indicator_last_observed_at`<sup>Optional</sup> <a name="threat_intel_indicator_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorLastObservedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]

threat_intel_indicator_last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

###### `threat_intel_indicator_source`<sup>Optional</sup> <a name="threat_intel_indicator_source" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorSource"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]

threat_intel_indicator_source block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

###### `threat_intel_indicator_source_url`<sup>Optional</sup> <a name="threat_intel_indicator_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorSourceUrl"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]

threat_intel_indicator_source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

###### `threat_intel_indicator_type`<sup>Optional</sup> <a name="threat_intel_indicator_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorType"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]

threat_intel_indicator_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

###### `threat_intel_indicator_value`<sup>Optional</sup> <a name="threat_intel_indicator_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.threatIntelIndicatorValue"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]

threat_intel_indicator_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

###### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.title"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]

title block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

###### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.type"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]

type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

###### `updated_at`<sup>Optional</sup> <a name="updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.updatedAt"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]

updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

###### `user_defined_values`<sup>Optional</sup> <a name="user_defined_values" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.userDefinedValues"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]

user_defined_values block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#user_defined_values | SecurityhubInsight#user_defined_values}

---

###### `verification_state`<sup>Optional</sup> <a name="verification_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.verificationState"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]

verification_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

###### `workflow_status`<sup>Optional</sup> <a name="workflow_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.putFilters.parameter.workflowStatus"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]

workflow_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

##### `reset_id` <a name="reset_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.resetRegion"></a>

```python
def reset_region() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource">is_terraform_resource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsight.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsight.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_resource` <a name="is_terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsight.is_terraform_resource(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.isTerraformResource.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsight.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a SecurityhubInsight resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the SecurityhubInsight to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing SecurityhubInsight that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the SecurityhubInsight to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments">terraform_meta_arguments</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.dependsOn">depends_on</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.arn">arn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filtersInput">filters_input</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput">group_by_attribute_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.idInput">id_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.nameInput">name_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttribute">group_by_attribute</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.id">id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.name">name</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.region">region</a></code> | <code>str</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `terraform_meta_arguments`<sup>Required</sup> <a name="terraform_meta_arguments" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformMetaArguments"></a>

```python
terraform_meta_arguments: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.dependsOn"></a>

```python
depends_on: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `arn`<sup>Required</sup> <a name="arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.arn"></a>

```python
arn: str
```

- *Type:* str

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filters"></a>

```python
filters: SecurityhubInsightFiltersOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference">SecurityhubInsightFiltersOutputReference</a>

---

##### `filters_input`<sup>Optional</sup> <a name="filters_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.filtersInput"></a>

```python
filters_input: SecurityhubInsightFilters
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---

##### `group_by_attribute_input`<sup>Optional</sup> <a name="group_by_attribute_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttributeInput"></a>

```python
group_by_attribute_input: str
```

- *Type:* str

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.idInput"></a>

```python
id_input: str
```

- *Type:* str

---

##### `name_input`<sup>Optional</sup> <a name="name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.nameInput"></a>

```python
name_input: str
```

- *Type:* str

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `group_by_attribute`<sup>Required</sup> <a name="group_by_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.groupByAttribute"></a>

```python
group_by_attribute: str
```

- *Type:* str

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.id"></a>

```python
id: str
```

- *Type:* str

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.name"></a>

```python
name: str
```

- *Type:* str

---

##### `region`<sup>Required</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.region"></a>

```python
region: str
```

- *Type:* str

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsight.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### SecurityhubInsightConfig <a name="SecurityhubInsightConfig" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightConfig(
  connection: SSHProvisionerConnection | WinrmProvisionerConnection = None,
  count: typing.Union[int, float] | TerraformCount = None,
  depends_on: typing.List[ITerraformDependable] = None,
  for_each: ITerraformIterator = None,
  lifecycle: TerraformResourceLifecycle = None,
  provider: TerraformProvider = None,
  provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner] = None,
  filters: SecurityhubInsightFilters,
  group_by_attribute: str,
  name: str,
  id: str = None,
  region: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.connection">connection</a></code> | <code>cdktn.SSHProvisionerConnection \| cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.count">count</a></code> | <code>typing.Union[int, float] \| cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.dependsOn">depends_on</a></code> | <code>typing.List[cdktn.ITerraformDependable]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.forEach">for_each</a></code> | <code>cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.lifecycle">lifecycle</a></code> | <code>cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provider">provider</a></code> | <code>cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provisioners">provisioners</a></code> | <code>typing.List[cdktn.FileProvisioner \| cdktn.LocalExecProvisioner \| cdktn.RemoteExecProvisioner]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.filters">filters</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | filters block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute">group_by_attribute</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute \| SecurityhubInsight#group_by_attribute}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.name">name</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name \| SecurityhubInsight#name}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.id">id</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id \| SecurityhubInsight#id}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.region">region</a></code> | <code>str</code> | Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference). |

---

##### `connection`<sup>Optional</sup> <a name="connection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.connection"></a>

```python
connection: SSHProvisionerConnection | WinrmProvisionerConnection
```

- *Type:* cdktn.SSHProvisionerConnection | cdktn.WinrmProvisionerConnection

---

##### `count`<sup>Optional</sup> <a name="count" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.count"></a>

```python
count: typing.Union[int, float] | TerraformCount
```

- *Type:* typing.Union[int, float] | cdktn.TerraformCount

---

##### `depends_on`<sup>Optional</sup> <a name="depends_on" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.dependsOn"></a>

```python
depends_on: typing.List[ITerraformDependable]
```

- *Type:* typing.List[cdktn.ITerraformDependable]

---

##### `for_each`<sup>Optional</sup> <a name="for_each" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.forEach"></a>

```python
for_each: ITerraformIterator
```

- *Type:* cdktn.ITerraformIterator

---

##### `lifecycle`<sup>Optional</sup> <a name="lifecycle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.lifecycle"></a>

```python
lifecycle: TerraformResourceLifecycle
```

- *Type:* cdktn.TerraformResourceLifecycle

---

##### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provider"></a>

```python
provider: TerraformProvider
```

- *Type:* cdktn.TerraformProvider

---

##### `provisioners`<sup>Optional</sup> <a name="provisioners" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.provisioners"></a>

```python
provisioners: typing.List[FileProvisioner | LocalExecProvisioner | RemoteExecProvisioner]
```

- *Type:* typing.List[cdktn.FileProvisioner | cdktn.LocalExecProvisioner | cdktn.RemoteExecProvisioner]

---

##### `filters`<sup>Required</sup> <a name="filters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.filters"></a>

```python
filters: SecurityhubInsightFilters
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

filters block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#filters | SecurityhubInsight#filters}

---

##### `group_by_attribute`<sup>Required</sup> <a name="group_by_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.groupByAttribute"></a>

```python
group_by_attribute: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#group_by_attribute | SecurityhubInsight#group_by_attribute}.

---

##### `name`<sup>Required</sup> <a name="name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.name"></a>

```python
name: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#name | SecurityhubInsight#name}.

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.id"></a>

```python
id: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightConfig.property.region"></a>

```python
region: str
```

- *Type:* str

Region where this resource will be [managed](https://docs.aws.amazon.com/general/latest/gr/rande.html#regional-endpoints). Defaults to the Region set in the [provider configuration](https://registry.terraform.io/providers/hashicorp/aws/latest/docs#aws-configuration-reference).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#region | SecurityhubInsight#region}

---

### SecurityhubInsightFilters <a name="SecurityhubInsightFilters" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFilters(
  aws_account_id: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountId] = None,
  aws_account_name: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountName] = None,
  company_name: IResolvable | typing.List[SecurityhubInsightFiltersCompanyName] = None,
  compliance_associated_standards_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceAssociatedStandardsId] = None,
  compliance_security_control_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlId] = None,
  compliance_security_control_parameters_name: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersName] = None,
  compliance_security_control_parameters_value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersValue] = None,
  compliance_status: IResolvable | typing.List[SecurityhubInsightFiltersComplianceStatus] = None,
  confidence: IResolvable | typing.List[SecurityhubInsightFiltersConfidence] = None,
  created_at: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt] = None,
  criticality: IResolvable | typing.List[SecurityhubInsightFiltersCriticality] = None,
  description: IResolvable | typing.List[SecurityhubInsightFiltersDescription] = None,
  finding_provider_fields_confidence: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsConfidence] = None,
  finding_provider_fields_criticality: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsCriticality] = None,
  finding_provider_fields_related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId] = None,
  finding_provider_fields_related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn] = None,
  finding_provider_fields_severity_label: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel] = None,
  finding_provider_fields_severity_original: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal] = None,
  finding_provider_fields_types: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsTypes] = None,
  first_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersFirstObservedAt] = None,
  generator_id: IResolvable | typing.List[SecurityhubInsightFiltersGeneratorId] = None,
  id: IResolvable | typing.List[SecurityhubInsightFiltersId] = None,
  keyword: IResolvable | typing.List[SecurityhubInsightFiltersKeyword] = None,
  last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersLastObservedAt] = None,
  malware_name: IResolvable | typing.List[SecurityhubInsightFiltersMalwareName] = None,
  malware_path: IResolvable | typing.List[SecurityhubInsightFiltersMalwarePath] = None,
  malware_state: IResolvable | typing.List[SecurityhubInsightFiltersMalwareState] = None,
  malware_type: IResolvable | typing.List[SecurityhubInsightFiltersMalwareType] = None,
  network_destination_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationDomain] = None,
  network_destination_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv4] = None,
  network_destination_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv6] = None,
  network_destination_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationPort] = None,
  network_direction: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDirection] = None,
  network_protocol: IResolvable | typing.List[SecurityhubInsightFiltersNetworkProtocol] = None,
  network_source_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceDomain] = None,
  network_source_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4] = None,
  network_source_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv6] = None,
  network_source_mac: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceMac] = None,
  network_source_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourcePort] = None,
  note_text: IResolvable | typing.List[SecurityhubInsightFiltersNoteText] = None,
  note_updated_at: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedAt] = None,
  note_updated_by: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedBy] = None,
  process_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessLaunchedAt] = None,
  process_name: IResolvable | typing.List[SecurityhubInsightFiltersProcessName] = None,
  process_parent_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessParentPid] = None,
  process_path: IResolvable | typing.List[SecurityhubInsightFiltersProcessPath] = None,
  process_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessPid] = None,
  process_terminated_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessTerminatedAt] = None,
  product_arn: IResolvable | typing.List[SecurityhubInsightFiltersProductArn] = None,
  product_fields: IResolvable | typing.List[SecurityhubInsightFiltersProductFields] = None,
  product_name: IResolvable | typing.List[SecurityhubInsightFiltersProductName] = None,
  recommendation_text: IResolvable | typing.List[SecurityhubInsightFiltersRecommendationText] = None,
  record_state: IResolvable | typing.List[SecurityhubInsightFiltersRecordState] = None,
  related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsId] = None,
  related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsProductArn] = None,
  resource_aws_ec2_instance_iam_instance_profile_arn: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn] = None,
  resource_aws_ec2_instance_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceImageId] = None,
  resource_aws_ec2_instance_ipv4_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses] = None,
  resource_aws_ec2_instance_ipv6_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses] = None,
  resource_aws_ec2_instance_key_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName] = None,
  resource_aws_ec2_instance_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt] = None,
  resource_aws_ec2_instance_subnet_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId] = None,
  resource_aws_ec2_instance_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceType] = None,
  resource_aws_ec2_instance_vpc_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId] = None,
  resource_aws_iam_access_key_created_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt] = None,
  resource_aws_iam_access_key_status: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus] = None,
  resource_aws_iam_access_key_user_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName] = None,
  resource_aws_s3_bucket_owner_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerId] = None,
  resource_aws_s3_bucket_owner_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerName] = None,
  resource_container_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageId] = None,
  resource_container_image_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageName] = None,
  resource_container_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerLaunchedAt] = None,
  resource_container_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerName] = None,
  resource_details_other: IResolvable | typing.List[SecurityhubInsightFiltersResourceDetailsOther] = None,
  resource_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceId] = None,
  resource_partition: IResolvable | typing.List[SecurityhubInsightFiltersResourcePartition] = None,
  resource_region: IResolvable | typing.List[SecurityhubInsightFiltersResourceRegion] = None,
  resource_tags: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags] = None,
  resource_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceType] = None,
  severity_label: IResolvable | typing.List[SecurityhubInsightFiltersSeverityLabel] = None,
  source_url: IResolvable | typing.List[SecurityhubInsightFiltersSourceUrl] = None,
  threat_intel_indicator_category: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorCategory] = None,
  threat_intel_indicator_last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt] = None,
  threat_intel_indicator_source: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSource] = None,
  threat_intel_indicator_source_url: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl] = None,
  threat_intel_indicator_type: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorType] = None,
  threat_intel_indicator_value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorValue] = None,
  title: IResolvable | typing.List[SecurityhubInsightFiltersTitle] = None,
  type: IResolvable | typing.List[SecurityhubInsightFiltersType] = None,
  updated_at: IResolvable | typing.List[SecurityhubInsightFiltersUpdatedAt] = None,
  user_defined_values: IResolvable | typing.List[SecurityhubInsightFiltersUserDefinedValues] = None,
  verification_state: IResolvable | typing.List[SecurityhubInsightFiltersVerificationState] = None,
  workflow_status: IResolvable | typing.List[SecurityhubInsightFiltersWorkflowStatus] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId">aws_account_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]</code> | aws_account_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName">aws_account_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]</code> | aws_account_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.companyName">company_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]</code> | company_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId">compliance_associated_standards_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]</code> | compliance_associated_standards_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId">compliance_security_control_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]</code> | compliance_security_control_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName">compliance_security_control_parameters_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]</code> | compliance_security_control_parameters_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue">compliance_security_control_parameters_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]</code> | compliance_security_control_parameters_value block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus">compliance_status</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]</code> | compliance_status block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.confidence">confidence</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]</code> | confidence block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.createdAt">created_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]</code> | created_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.criticality">criticality</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]</code> | criticality block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.description">description</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]</code> | description block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence">finding_provider_fields_confidence</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]</code> | finding_provider_fields_confidence block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality">finding_provider_fields_criticality</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]</code> | finding_provider_fields_criticality block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId">finding_provider_fields_related_findings_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]</code> | finding_provider_fields_related_findings_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn">finding_provider_fields_related_findings_product_arn</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]</code> | finding_provider_fields_related_findings_product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel">finding_provider_fields_severity_label</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]</code> | finding_provider_fields_severity_label block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal">finding_provider_fields_severity_original</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]</code> | finding_provider_fields_severity_original block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes">finding_provider_fields_types</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]</code> | finding_provider_fields_types block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt">first_observed_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]</code> | first_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.generatorId">generator_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]</code> | generator_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.id">id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]</code> | id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.keyword">keyword</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]</code> | keyword block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt">last_observed_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]</code> | last_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareName">malware_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]</code> | malware_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwarePath">malware_path</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]</code> | malware_path block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareState">malware_state</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]</code> | malware_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareType">malware_type</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]</code> | malware_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain">network_destination_domain</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]</code> | network_destination_domain block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv4">network_destination_ipv4</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]</code> | network_destination_ipv4 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv6">network_destination_ipv6</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]</code> | network_destination_ipv6 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort">network_destination_port</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]</code> | network_destination_port block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDirection">network_direction</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]</code> | network_direction block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol">network_protocol</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]</code> | network_protocol block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain">network_source_domain</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]</code> | network_source_domain block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv4">network_source_ipv4</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]</code> | network_source_ipv4 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv6">network_source_ipv6</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]</code> | network_source_ipv6 block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac">network_source_mac</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]</code> | network_source_mac block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort">network_source_port</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]</code> | network_source_port block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteText">note_text</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]</code> | note_text block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt">note_updated_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]</code> | note_updated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy">note_updated_by</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]</code> | note_updated_by block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt">process_launched_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]</code> | process_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processName">process_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]</code> | process_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processParentPid">process_parent_pid</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]</code> | process_parent_pid block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPath">process_path</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]</code> | process_path block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPid">process_pid</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]</code> | process_pid block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt">process_terminated_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]</code> | process_terminated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productArn">product_arn</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]</code> | product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productFields">product_fields</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]</code> | product_fields block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productName">product_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]</code> | product_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recommendationText">recommendation_text</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]</code> | recommendation_text block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recordState">record_state</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]</code> | record_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId">related_findings_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]</code> | related_findings_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn">related_findings_product_arn</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]</code> | related_findings_product_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn">resource_aws_ec2_instance_iam_instance_profile_arn</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]</code> | resource_aws_ec2_instance_iam_instance_profile_arn block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId">resource_aws_ec2_instance_image_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]</code> | resource_aws_ec2_instance_image_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv4Addresses">resource_aws_ec2_instance_ipv4_addresses</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]</code> | resource_aws_ec2_instance_ipv4_addresses block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv6Addresses">resource_aws_ec2_instance_ipv6_addresses</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]</code> | resource_aws_ec2_instance_ipv6_addresses block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName">resource_aws_ec2_instance_key_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]</code> | resource_aws_ec2_instance_key_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt">resource_aws_ec2_instance_launched_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]</code> | resource_aws_ec2_instance_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId">resource_aws_ec2_instance_subnet_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]</code> | resource_aws_ec2_instance_subnet_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType">resource_aws_ec2_instance_type</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]</code> | resource_aws_ec2_instance_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId">resource_aws_ec2_instance_vpc_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]</code> | resource_aws_ec2_instance_vpc_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt">resource_aws_iam_access_key_created_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]</code> | resource_aws_iam_access_key_created_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus">resource_aws_iam_access_key_status</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]</code> | resource_aws_iam_access_key_status block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName">resource_aws_iam_access_key_user_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]</code> | resource_aws_iam_access_key_user_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId">resource_aws_s3_bucket_owner_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]</code> | resource_aws_s3_bucket_owner_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName">resource_aws_s3_bucket_owner_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]</code> | resource_aws_s3_bucket_owner_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId">resource_container_image_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]</code> | resource_container_image_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName">resource_container_image_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]</code> | resource_container_image_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt">resource_container_launched_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]</code> | resource_container_launched_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName">resource_container_name</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]</code> | resource_container_name block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther">resource_details_other</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]</code> | resource_details_other block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceId">resource_id</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]</code> | resource_id block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition">resource_partition</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]</code> | resource_partition block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion">resource_region</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]</code> | resource_region block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceTags">resource_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]</code> | resource_tags block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceType">resource_type</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]</code> | resource_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.severityLabel">severity_label</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]</code> | severity_label block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl">source_url</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]</code> | source_url block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory">threat_intel_indicator_category</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]</code> | threat_intel_indicator_category block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt">threat_intel_indicator_last_observed_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]</code> | threat_intel_indicator_last_observed_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource">threat_intel_indicator_source</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]</code> | threat_intel_indicator_source block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl">threat_intel_indicator_source_url</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]</code> | threat_intel_indicator_source_url block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType">threat_intel_indicator_type</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]</code> | threat_intel_indicator_type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue">threat_intel_indicator_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]</code> | threat_intel_indicator_value block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.title">title</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]</code> | title block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.type">type</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]</code> | type block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.updatedAt">updated_at</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]</code> | updated_at block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.userDefinedValues">user_defined_values</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]</code> | user_defined_values block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.verificationState">verification_state</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]</code> | verification_state block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus">workflow_status</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]</code> | workflow_status block. |

---

##### `aws_account_id`<sup>Optional</sup> <a name="aws_account_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountId"></a>

```python
aws_account_id: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]

aws_account_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_id | SecurityhubInsight#aws_account_id}

---

##### `aws_account_name`<sup>Optional</sup> <a name="aws_account_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.awsAccountName"></a>

```python
aws_account_name: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]

aws_account_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#aws_account_name | SecurityhubInsight#aws_account_name}

---

##### `company_name`<sup>Optional</sup> <a name="company_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.companyName"></a>

```python
company_name: IResolvable | typing.List[SecurityhubInsightFiltersCompanyName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]

company_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#company_name | SecurityhubInsight#company_name}

---

##### `compliance_associated_standards_id`<sup>Optional</sup> <a name="compliance_associated_standards_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceAssociatedStandardsId"></a>

```python
compliance_associated_standards_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceAssociatedStandardsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]

compliance_associated_standards_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_associated_standards_id | SecurityhubInsight#compliance_associated_standards_id}

---

##### `compliance_security_control_id`<sup>Optional</sup> <a name="compliance_security_control_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlId"></a>

```python
compliance_security_control_id: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]

compliance_security_control_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_id | SecurityhubInsight#compliance_security_control_id}

---

##### `compliance_security_control_parameters_name`<sup>Optional</sup> <a name="compliance_security_control_parameters_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersName"></a>

```python
compliance_security_control_parameters_name: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]

compliance_security_control_parameters_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_name | SecurityhubInsight#compliance_security_control_parameters_name}

---

##### `compliance_security_control_parameters_value`<sup>Optional</sup> <a name="compliance_security_control_parameters_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceSecurityControlParametersValue"></a>

```python
compliance_security_control_parameters_value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersValue]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]

compliance_security_control_parameters_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_security_control_parameters_value | SecurityhubInsight#compliance_security_control_parameters_value}

---

##### `compliance_status`<sup>Optional</sup> <a name="compliance_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.complianceStatus"></a>

```python
compliance_status: IResolvable | typing.List[SecurityhubInsightFiltersComplianceStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]

compliance_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#compliance_status | SecurityhubInsight#compliance_status}

---

##### `confidence`<sup>Optional</sup> <a name="confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.confidence"></a>

```python
confidence: IResolvable | typing.List[SecurityhubInsightFiltersConfidence]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]

confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#confidence | SecurityhubInsight#confidence}

---

##### `created_at`<sup>Optional</sup> <a name="created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.createdAt"></a>

```python
created_at: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]

created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#created_at | SecurityhubInsight#created_at}

---

##### `criticality`<sup>Optional</sup> <a name="criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.criticality"></a>

```python
criticality: IResolvable | typing.List[SecurityhubInsightFiltersCriticality]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]

criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#criticality | SecurityhubInsight#criticality}

---

##### `description`<sup>Optional</sup> <a name="description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.description"></a>

```python
description: IResolvable | typing.List[SecurityhubInsightFiltersDescription]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]

description block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#description | SecurityhubInsight#description}

---

##### `finding_provider_fields_confidence`<sup>Optional</sup> <a name="finding_provider_fields_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsConfidence"></a>

```python
finding_provider_fields_confidence: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsConfidence]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]

finding_provider_fields_confidence block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_confidence | SecurityhubInsight#finding_provider_fields_confidence}

---

##### `finding_provider_fields_criticality`<sup>Optional</sup> <a name="finding_provider_fields_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsCriticality"></a>

```python
finding_provider_fields_criticality: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsCriticality]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]

finding_provider_fields_criticality block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_criticality | SecurityhubInsight#finding_provider_fields_criticality}

---

##### `finding_provider_fields_related_findings_id`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsId"></a>

```python
finding_provider_fields_related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]

finding_provider_fields_related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_id | SecurityhubInsight#finding_provider_fields_related_findings_id}

---

##### `finding_provider_fields_related_findings_product_arn`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```python
finding_provider_fields_related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]

finding_provider_fields_related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_related_findings_product_arn | SecurityhubInsight#finding_provider_fields_related_findings_product_arn}

---

##### `finding_provider_fields_severity_label`<sup>Optional</sup> <a name="finding_provider_fields_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityLabel"></a>

```python
finding_provider_fields_severity_label: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]

finding_provider_fields_severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_label | SecurityhubInsight#finding_provider_fields_severity_label}

---

##### `finding_provider_fields_severity_original`<sup>Optional</sup> <a name="finding_provider_fields_severity_original" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsSeverityOriginal"></a>

```python
finding_provider_fields_severity_original: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]

finding_provider_fields_severity_original block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_severity_original | SecurityhubInsight#finding_provider_fields_severity_original}

---

##### `finding_provider_fields_types`<sup>Optional</sup> <a name="finding_provider_fields_types" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.findingProviderFieldsTypes"></a>

```python
finding_provider_fields_types: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsTypes]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]

finding_provider_fields_types block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#finding_provider_fields_types | SecurityhubInsight#finding_provider_fields_types}

---

##### `first_observed_at`<sup>Optional</sup> <a name="first_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.firstObservedAt"></a>

```python
first_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersFirstObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]

first_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#first_observed_at | SecurityhubInsight#first_observed_at}

---

##### `generator_id`<sup>Optional</sup> <a name="generator_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.generatorId"></a>

```python
generator_id: IResolvable | typing.List[SecurityhubInsightFiltersGeneratorId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]

generator_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#generator_id | SecurityhubInsight#generator_id}

---

##### `id`<sup>Optional</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.id"></a>

```python
id: IResolvable | typing.List[SecurityhubInsightFiltersId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]

id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#id | SecurityhubInsight#id}

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---

##### `keyword`<sup>Optional</sup> <a name="keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.keyword"></a>

```python
keyword: IResolvable | typing.List[SecurityhubInsightFiltersKeyword]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]

keyword block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#keyword | SecurityhubInsight#keyword}

---

##### `last_observed_at`<sup>Optional</sup> <a name="last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.lastObservedAt"></a>

```python
last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersLastObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]

last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#last_observed_at | SecurityhubInsight#last_observed_at}

---

##### `malware_name`<sup>Optional</sup> <a name="malware_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareName"></a>

```python
malware_name: IResolvable | typing.List[SecurityhubInsightFiltersMalwareName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]

malware_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_name | SecurityhubInsight#malware_name}

---

##### `malware_path`<sup>Optional</sup> <a name="malware_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwarePath"></a>

```python
malware_path: IResolvable | typing.List[SecurityhubInsightFiltersMalwarePath]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]

malware_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_path | SecurityhubInsight#malware_path}

---

##### `malware_state`<sup>Optional</sup> <a name="malware_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareState"></a>

```python
malware_state: IResolvable | typing.List[SecurityhubInsightFiltersMalwareState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]

malware_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_state | SecurityhubInsight#malware_state}

---

##### `malware_type`<sup>Optional</sup> <a name="malware_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.malwareType"></a>

```python
malware_type: IResolvable | typing.List[SecurityhubInsightFiltersMalwareType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]

malware_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#malware_type | SecurityhubInsight#malware_type}

---

##### `network_destination_domain`<sup>Optional</sup> <a name="network_destination_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationDomain"></a>

```python
network_destination_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationDomain]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]

network_destination_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_domain | SecurityhubInsight#network_destination_domain}

---

##### `network_destination_ipv4`<sup>Optional</sup> <a name="network_destination_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv4"></a>

```python
network_destination_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv4]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]

network_destination_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv4 | SecurityhubInsight#network_destination_ipv4}

---

##### `network_destination_ipv6`<sup>Optional</sup> <a name="network_destination_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationIpv6"></a>

```python
network_destination_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv6]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]

network_destination_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_ipv6 | SecurityhubInsight#network_destination_ipv6}

---

##### `network_destination_port`<sup>Optional</sup> <a name="network_destination_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDestinationPort"></a>

```python
network_destination_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationPort]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]

network_destination_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_destination_port | SecurityhubInsight#network_destination_port}

---

##### `network_direction`<sup>Optional</sup> <a name="network_direction" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkDirection"></a>

```python
network_direction: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDirection]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]

network_direction block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_direction | SecurityhubInsight#network_direction}

---

##### `network_protocol`<sup>Optional</sup> <a name="network_protocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkProtocol"></a>

```python
network_protocol: IResolvable | typing.List[SecurityhubInsightFiltersNetworkProtocol]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]

network_protocol block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_protocol | SecurityhubInsight#network_protocol}

---

##### `network_source_domain`<sup>Optional</sup> <a name="network_source_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceDomain"></a>

```python
network_source_domain: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceDomain]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]

network_source_domain block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_domain | SecurityhubInsight#network_source_domain}

---

##### `network_source_ipv4`<sup>Optional</sup> <a name="network_source_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv4"></a>

```python
network_source_ipv4: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]

network_source_ipv4 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv4 | SecurityhubInsight#network_source_ipv4}

---

##### `network_source_ipv6`<sup>Optional</sup> <a name="network_source_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceIpv6"></a>

```python
network_source_ipv6: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv6]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]

network_source_ipv6 block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_ipv6 | SecurityhubInsight#network_source_ipv6}

---

##### `network_source_mac`<sup>Optional</sup> <a name="network_source_mac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourceMac"></a>

```python
network_source_mac: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceMac]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]

network_source_mac block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_mac | SecurityhubInsight#network_source_mac}

---

##### `network_source_port`<sup>Optional</sup> <a name="network_source_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.networkSourcePort"></a>

```python
network_source_port: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourcePort]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]

network_source_port block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#network_source_port | SecurityhubInsight#network_source_port}

---

##### `note_text`<sup>Optional</sup> <a name="note_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteText"></a>

```python
note_text: IResolvable | typing.List[SecurityhubInsightFiltersNoteText]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]

note_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_text | SecurityhubInsight#note_text}

---

##### `note_updated_at`<sup>Optional</sup> <a name="note_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedAt"></a>

```python
note_updated_at: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]

note_updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_at | SecurityhubInsight#note_updated_at}

---

##### `note_updated_by`<sup>Optional</sup> <a name="note_updated_by" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.noteUpdatedBy"></a>

```python
note_updated_by: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedBy]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]

note_updated_by block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#note_updated_by | SecurityhubInsight#note_updated_by}

---

##### `process_launched_at`<sup>Optional</sup> <a name="process_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processLaunchedAt"></a>

```python
process_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]

process_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_launched_at | SecurityhubInsight#process_launched_at}

---

##### `process_name`<sup>Optional</sup> <a name="process_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processName"></a>

```python
process_name: IResolvable | typing.List[SecurityhubInsightFiltersProcessName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]

process_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_name | SecurityhubInsight#process_name}

---

##### `process_parent_pid`<sup>Optional</sup> <a name="process_parent_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processParentPid"></a>

```python
process_parent_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessParentPid]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]

process_parent_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_parent_pid | SecurityhubInsight#process_parent_pid}

---

##### `process_path`<sup>Optional</sup> <a name="process_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPath"></a>

```python
process_path: IResolvable | typing.List[SecurityhubInsightFiltersProcessPath]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]

process_path block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_path | SecurityhubInsight#process_path}

---

##### `process_pid`<sup>Optional</sup> <a name="process_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processPid"></a>

```python
process_pid: IResolvable | typing.List[SecurityhubInsightFiltersProcessPid]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]

process_pid block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_pid | SecurityhubInsight#process_pid}

---

##### `process_terminated_at`<sup>Optional</sup> <a name="process_terminated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.processTerminatedAt"></a>

```python
process_terminated_at: IResolvable | typing.List[SecurityhubInsightFiltersProcessTerminatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]

process_terminated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#process_terminated_at | SecurityhubInsight#process_terminated_at}

---

##### `product_arn`<sup>Optional</sup> <a name="product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productArn"></a>

```python
product_arn: IResolvable | typing.List[SecurityhubInsightFiltersProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]

product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_arn | SecurityhubInsight#product_arn}

---

##### `product_fields`<sup>Optional</sup> <a name="product_fields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productFields"></a>

```python
product_fields: IResolvable | typing.List[SecurityhubInsightFiltersProductFields]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]

product_fields block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_fields | SecurityhubInsight#product_fields}

---

##### `product_name`<sup>Optional</sup> <a name="product_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.productName"></a>

```python
product_name: IResolvable | typing.List[SecurityhubInsightFiltersProductName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]

product_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#product_name | SecurityhubInsight#product_name}

---

##### `recommendation_text`<sup>Optional</sup> <a name="recommendation_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recommendationText"></a>

```python
recommendation_text: IResolvable | typing.List[SecurityhubInsightFiltersRecommendationText]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]

recommendation_text block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#recommendation_text | SecurityhubInsight#recommendation_text}

---

##### `record_state`<sup>Optional</sup> <a name="record_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.recordState"></a>

```python
record_state: IResolvable | typing.List[SecurityhubInsightFiltersRecordState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]

record_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#record_state | SecurityhubInsight#record_state}

---

##### `related_findings_id`<sup>Optional</sup> <a name="related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsId"></a>

```python
related_findings_id: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]

related_findings_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_id | SecurityhubInsight#related_findings_id}

---

##### `related_findings_product_arn`<sup>Optional</sup> <a name="related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.relatedFindingsProductArn"></a>

```python
related_findings_product_arn: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]

related_findings_product_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#related_findings_product_arn | SecurityhubInsight#related_findings_product_arn}

---

##### `resource_aws_ec2_instance_iam_instance_profile_arn`<sup>Optional</sup> <a name="resource_aws_ec2_instance_iam_instance_profile_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```python
resource_aws_ec2_instance_iam_instance_profile_arn: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]

resource_aws_ec2_instance_iam_instance_profile_arn block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_iam_instance_profile_arn | SecurityhubInsight#resource_aws_ec2_instance_iam_instance_profile_arn}

---

##### `resource_aws_ec2_instance_image_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceImageId"></a>

```python
resource_aws_ec2_instance_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceImageId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]

resource_aws_ec2_instance_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_image_id | SecurityhubInsight#resource_aws_ec2_instance_image_id}

---

##### `resource_aws_ec2_instance_ipv4_addresses`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv4_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv4Addresses"></a>

```python
resource_aws_ec2_instance_ipv4_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]

resource_aws_ec2_instance_ipv4_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv4_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv4_addresses}

---

##### `resource_aws_ec2_instance_ipv6_addresses`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv6_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceIpv6Addresses"></a>

```python
resource_aws_ec2_instance_ipv6_addresses: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]

resource_aws_ec2_instance_ipv6_addresses block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_ipv6_addresses | SecurityhubInsight#resource_aws_ec2_instance_ipv6_addresses}

---

##### `resource_aws_ec2_instance_key_name`<sup>Optional</sup> <a name="resource_aws_ec2_instance_key_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceKeyName"></a>

```python
resource_aws_ec2_instance_key_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]

resource_aws_ec2_instance_key_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_key_name | SecurityhubInsight#resource_aws_ec2_instance_key_name}

---

##### `resource_aws_ec2_instance_launched_at`<sup>Optional</sup> <a name="resource_aws_ec2_instance_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceLaunchedAt"></a>

```python
resource_aws_ec2_instance_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]

resource_aws_ec2_instance_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_launched_at | SecurityhubInsight#resource_aws_ec2_instance_launched_at}

---

##### `resource_aws_ec2_instance_subnet_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_subnet_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceSubnetId"></a>

```python
resource_aws_ec2_instance_subnet_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]

resource_aws_ec2_instance_subnet_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_subnet_id | SecurityhubInsight#resource_aws_ec2_instance_subnet_id}

---

##### `resource_aws_ec2_instance_type`<sup>Optional</sup> <a name="resource_aws_ec2_instance_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceType"></a>

```python
resource_aws_ec2_instance_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]

resource_aws_ec2_instance_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_type | SecurityhubInsight#resource_aws_ec2_instance_type}

---

##### `resource_aws_ec2_instance_vpc_id`<sup>Optional</sup> <a name="resource_aws_ec2_instance_vpc_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsEc2InstanceVpcId"></a>

```python
resource_aws_ec2_instance_vpc_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]

resource_aws_ec2_instance_vpc_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_ec2_instance_vpc_id | SecurityhubInsight#resource_aws_ec2_instance_vpc_id}

---

##### `resource_aws_iam_access_key_created_at`<sup>Optional</sup> <a name="resource_aws_iam_access_key_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyCreatedAt"></a>

```python
resource_aws_iam_access_key_created_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]

resource_aws_iam_access_key_created_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_created_at | SecurityhubInsight#resource_aws_iam_access_key_created_at}

---

##### `resource_aws_iam_access_key_status`<sup>Optional</sup> <a name="resource_aws_iam_access_key_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyStatus"></a>

```python
resource_aws_iam_access_key_status: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]

resource_aws_iam_access_key_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_status | SecurityhubInsight#resource_aws_iam_access_key_status}

---

##### `resource_aws_iam_access_key_user_name`<sup>Optional</sup> <a name="resource_aws_iam_access_key_user_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsIamAccessKeyUserName"></a>

```python
resource_aws_iam_access_key_user_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]

resource_aws_iam_access_key_user_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_iam_access_key_user_name | SecurityhubInsight#resource_aws_iam_access_key_user_name}

---

##### `resource_aws_s3_bucket_owner_id`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerId"></a>

```python
resource_aws_s3_bucket_owner_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]

resource_aws_s3_bucket_owner_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_id | SecurityhubInsight#resource_aws_s3_bucket_owner_id}

---

##### `resource_aws_s3_bucket_owner_name`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceAwsS3BucketOwnerName"></a>

```python
resource_aws_s3_bucket_owner_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]

resource_aws_s3_bucket_owner_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_aws_s3_bucket_owner_name | SecurityhubInsight#resource_aws_s3_bucket_owner_name}

---

##### `resource_container_image_id`<sup>Optional</sup> <a name="resource_container_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageId"></a>

```python
resource_container_image_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]

resource_container_image_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_id | SecurityhubInsight#resource_container_image_id}

---

##### `resource_container_image_name`<sup>Optional</sup> <a name="resource_container_image_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerImageName"></a>

```python
resource_container_image_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]

resource_container_image_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_image_name | SecurityhubInsight#resource_container_image_name}

---

##### `resource_container_launched_at`<sup>Optional</sup> <a name="resource_container_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerLaunchedAt"></a>

```python
resource_container_launched_at: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]

resource_container_launched_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_launched_at | SecurityhubInsight#resource_container_launched_at}

---

##### `resource_container_name`<sup>Optional</sup> <a name="resource_container_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceContainerName"></a>

```python
resource_container_name: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]

resource_container_name block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_container_name | SecurityhubInsight#resource_container_name}

---

##### `resource_details_other`<sup>Optional</sup> <a name="resource_details_other" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceDetailsOther"></a>

```python
resource_details_other: IResolvable | typing.List[SecurityhubInsightFiltersResourceDetailsOther]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]

resource_details_other block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_details_other | SecurityhubInsight#resource_details_other}

---

##### `resource_id`<sup>Optional</sup> <a name="resource_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceId"></a>

```python
resource_id: IResolvable | typing.List[SecurityhubInsightFiltersResourceId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]

resource_id block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_id | SecurityhubInsight#resource_id}

---

##### `resource_partition`<sup>Optional</sup> <a name="resource_partition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourcePartition"></a>

```python
resource_partition: IResolvable | typing.List[SecurityhubInsightFiltersResourcePartition]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]

resource_partition block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_partition | SecurityhubInsight#resource_partition}

---

##### `resource_region`<sup>Optional</sup> <a name="resource_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceRegion"></a>

```python
resource_region: IResolvable | typing.List[SecurityhubInsightFiltersResourceRegion]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]

resource_region block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_region | SecurityhubInsight#resource_region}

---

##### `resource_tags`<sup>Optional</sup> <a name="resource_tags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceTags"></a>

```python
resource_tags: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]

resource_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_tags | SecurityhubInsight#resource_tags}

---

##### `resource_type`<sup>Optional</sup> <a name="resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.resourceType"></a>

```python
resource_type: IResolvable | typing.List[SecurityhubInsightFiltersResourceType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]

resource_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#resource_type | SecurityhubInsight#resource_type}

---

##### `severity_label`<sup>Optional</sup> <a name="severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.severityLabel"></a>

```python
severity_label: IResolvable | typing.List[SecurityhubInsightFiltersSeverityLabel]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]

severity_label block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#severity_label | SecurityhubInsight#severity_label}

---

##### `source_url`<sup>Optional</sup> <a name="source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.sourceUrl"></a>

```python
source_url: IResolvable | typing.List[SecurityhubInsightFiltersSourceUrl]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]

source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#source_url | SecurityhubInsight#source_url}

---

##### `threat_intel_indicator_category`<sup>Optional</sup> <a name="threat_intel_indicator_category" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorCategory"></a>

```python
threat_intel_indicator_category: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorCategory]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]

threat_intel_indicator_category block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_category | SecurityhubInsight#threat_intel_indicator_category}

---

##### `threat_intel_indicator_last_observed_at`<sup>Optional</sup> <a name="threat_intel_indicator_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorLastObservedAt"></a>

```python
threat_intel_indicator_last_observed_at: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]

threat_intel_indicator_last_observed_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_last_observed_at | SecurityhubInsight#threat_intel_indicator_last_observed_at}

---

##### `threat_intel_indicator_source`<sup>Optional</sup> <a name="threat_intel_indicator_source" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSource"></a>

```python
threat_intel_indicator_source: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSource]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]

threat_intel_indicator_source block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source | SecurityhubInsight#threat_intel_indicator_source}

---

##### `threat_intel_indicator_source_url`<sup>Optional</sup> <a name="threat_intel_indicator_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorSourceUrl"></a>

```python
threat_intel_indicator_source_url: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]

threat_intel_indicator_source_url block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_source_url | SecurityhubInsight#threat_intel_indicator_source_url}

---

##### `threat_intel_indicator_type`<sup>Optional</sup> <a name="threat_intel_indicator_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorType"></a>

```python
threat_intel_indicator_type: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]

threat_intel_indicator_type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_type | SecurityhubInsight#threat_intel_indicator_type}

---

##### `threat_intel_indicator_value`<sup>Optional</sup> <a name="threat_intel_indicator_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.threatIntelIndicatorValue"></a>

```python
threat_intel_indicator_value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorValue]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]

threat_intel_indicator_value block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#threat_intel_indicator_value | SecurityhubInsight#threat_intel_indicator_value}

---

##### `title`<sup>Optional</sup> <a name="title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.title"></a>

```python
title: IResolvable | typing.List[SecurityhubInsightFiltersTitle]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]

title block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#title | SecurityhubInsight#title}

---

##### `type`<sup>Optional</sup> <a name="type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.type"></a>

```python
type: IResolvable | typing.List[SecurityhubInsightFiltersType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]

type block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#type | SecurityhubInsight#type}

---

##### `updated_at`<sup>Optional</sup> <a name="updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.updatedAt"></a>

```python
updated_at: IResolvable | typing.List[SecurityhubInsightFiltersUpdatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]

updated_at block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#updated_at | SecurityhubInsight#updated_at}

---

##### `user_defined_values`<sup>Optional</sup> <a name="user_defined_values" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.userDefinedValues"></a>

```python
user_defined_values: IResolvable | typing.List[SecurityhubInsightFiltersUserDefinedValues]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]

user_defined_values block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#user_defined_values | SecurityhubInsight#user_defined_values}

---

##### `verification_state`<sup>Optional</sup> <a name="verification_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.verificationState"></a>

```python
verification_state: IResolvable | typing.List[SecurityhubInsightFiltersVerificationState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]

verification_state block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#verification_state | SecurityhubInsight#verification_state}

---

##### `workflow_status`<sup>Optional</sup> <a name="workflow_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters.property.workflowStatus"></a>

```python
workflow_status: IResolvable | typing.List[SecurityhubInsightFiltersWorkflowStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]

workflow_status block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#workflow_status | SecurityhubInsight#workflow_status}

---

### SecurityhubInsightFiltersAwsAccountId <a name="SecurityhubInsightFiltersAwsAccountId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersAwsAccountId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersAwsAccountName <a name="SecurityhubInsightFiltersAwsAccountName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersAwsAccountName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersCompanyName <a name="SecurityhubInsightFiltersCompanyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCompanyName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceAssociatedStandardsId <a name="SecurityhubInsightFiltersComplianceAssociatedStandardsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlId <a name="SecurityhubInsightFiltersComplianceSecurityControlId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersName <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceSecurityControlParametersValue <a name="SecurityhubInsightFiltersComplianceSecurityControlParametersValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersComplianceStatus <a name="SecurityhubInsightFiltersComplianceStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersComplianceStatus(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersConfidence <a name="SecurityhubInsightFiltersConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersConfidence(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersCreatedAt <a name="SecurityhubInsightFiltersCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCreatedAt(
  date_range: SecurityhubInsightFiltersCreatedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersCreatedAtDateRange <a name="SecurityhubInsightFiltersCreatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersCriticality <a name="SecurityhubInsightFiltersCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCriticality(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersDescription <a name="SecurityhubInsightFiltersDescription" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersDescription(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsConfidence <a name="SecurityhubInsightFiltersFindingProviderFieldsConfidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersFindingProviderFieldsCriticality <a name="SecurityhubInsightFiltersFindingProviderFieldsCriticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn <a name="SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal <a name="SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFindingProviderFieldsTypes <a name="SecurityhubInsightFiltersFindingProviderFieldsTypes" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersFirstObservedAt <a name="SecurityhubInsightFiltersFirstObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFirstObservedAt(
  date_range: SecurityhubInsightFiltersFirstObservedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersFirstObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange">SecurityhubInsightFiltersFirstObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersFirstObservedAtDateRange <a name="SecurityhubInsightFiltersFirstObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersGeneratorId <a name="SecurityhubInsightFiltersGeneratorId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersGeneratorId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersId <a name="SecurityhubInsightFiltersId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersKeyword <a name="SecurityhubInsightFiltersKeyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersKeyword(
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersLastObservedAt <a name="SecurityhubInsightFiltersLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersLastObservedAt(
  date_range: SecurityhubInsightFiltersLastObservedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersLastObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange">SecurityhubInsightFiltersLastObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersLastObservedAtDateRange <a name="SecurityhubInsightFiltersLastObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareName <a name="SecurityhubInsightFiltersMalwareName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersMalwareName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwarePath <a name="SecurityhubInsightFiltersMalwarePath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersMalwarePath(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareState <a name="SecurityhubInsightFiltersMalwareState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersMalwareState(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersMalwareType <a name="SecurityhubInsightFiltersMalwareType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersMalwareType(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkDestinationDomain <a name="SecurityhubInsightFiltersNetworkDestinationDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkDestinationIpv4 <a name="SecurityhubInsightFiltersNetworkDestinationIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkDestinationIpv6 <a name="SecurityhubInsightFiltersNetworkDestinationIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkDestinationPort <a name="SecurityhubInsightFiltersNetworkDestinationPort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersNetworkDirection <a name="SecurityhubInsightFiltersNetworkDirection" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkDirection(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkProtocol <a name="SecurityhubInsightFiltersNetworkProtocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkProtocol(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourceDomain <a name="SecurityhubInsightFiltersNetworkSourceDomain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourceIpv4 <a name="SecurityhubInsightFiltersNetworkSourceIpv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkSourceIpv6 <a name="SecurityhubInsightFiltersNetworkSourceIpv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersNetworkSourceMac <a name="SecurityhubInsightFiltersNetworkSourceMac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNetworkSourcePort <a name="SecurityhubInsightFiltersNetworkSourcePort" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersNoteText <a name="SecurityhubInsightFiltersNoteText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNoteText(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNoteUpdatedAt <a name="SecurityhubInsightFiltersNoteUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt(
  date_range: SecurityhubInsightFiltersNoteUpdatedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersNoteUpdatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange">SecurityhubInsightFiltersNoteUpdatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersNoteUpdatedAtDateRange <a name="SecurityhubInsightFiltersNoteUpdatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersNoteUpdatedBy <a name="SecurityhubInsightFiltersNoteUpdatedBy" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessLaunchedAt <a name="SecurityhubInsightFiltersProcessLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt(
  date_range: SecurityhubInsightFiltersProcessLaunchedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersProcessLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange">SecurityhubInsightFiltersProcessLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersProcessLaunchedAtDateRange <a name="SecurityhubInsightFiltersProcessLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessName <a name="SecurityhubInsightFiltersProcessName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessParentPid <a name="SecurityhubInsightFiltersProcessParentPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessParentPid(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersProcessPath <a name="SecurityhubInsightFiltersProcessPath" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessPath(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProcessPid <a name="SecurityhubInsightFiltersProcessPid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessPid(
  eq: str = None,
  gte: str = None,
  lte: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq">eq</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq \| SecurityhubInsight#eq}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte">gte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte \| SecurityhubInsight#gte}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte">lte</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte \| SecurityhubInsight#lte}. |

---

##### `eq`<sup>Optional</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.eq"></a>

```python
eq: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#eq | SecurityhubInsight#eq}.

---

##### `gte`<sup>Optional</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.gte"></a>

```python
gte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#gte | SecurityhubInsight#gte}.

---

##### `lte`<sup>Optional</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid.property.lte"></a>

```python
lte: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#lte | SecurityhubInsight#lte}.

---

### SecurityhubInsightFiltersProcessTerminatedAt <a name="SecurityhubInsightFiltersProcessTerminatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt(
  date_range: SecurityhubInsightFiltersProcessTerminatedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersProcessTerminatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange">SecurityhubInsightFiltersProcessTerminatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersProcessTerminatedAtDateRange <a name="SecurityhubInsightFiltersProcessTerminatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductArn <a name="SecurityhubInsightFiltersProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProductArn(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductFields <a name="SecurityhubInsightFiltersProductFields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProductFields(
  comparison: str,
  key: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersProductName <a name="SecurityhubInsightFiltersProductName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersProductName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRecommendationText <a name="SecurityhubInsightFiltersRecommendationText" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersRecommendationText(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRecordState <a name="SecurityhubInsightFiltersRecordState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersRecordState(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRelatedFindingsId <a name="SecurityhubInsightFiltersRelatedFindingsId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersRelatedFindingsProductArn <a name="SecurityhubInsightFiltersRelatedFindingsProductArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceImageId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses(
  cidr: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.property.cidr">cidr</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr \| SecurityhubInsight#cidr}. |

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#cidr | SecurityhubInsight#cidr}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt(
  date_range: SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceType <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId <a name="SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt(
  date_range: SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName <a name="SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerId <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceAwsS3BucketOwnerName <a name="SecurityhubInsightFiltersResourceAwsS3BucketOwnerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerImageId <a name="SecurityhubInsightFiltersResourceContainerImageId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerImageName <a name="SecurityhubInsightFiltersResourceContainerImageName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerLaunchedAt <a name="SecurityhubInsightFiltersResourceContainerLaunchedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt(
  date_range: SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange">SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange <a name="SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceContainerName <a name="SecurityhubInsightFiltersResourceContainerName" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceContainerName(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceDetailsOther <a name="SecurityhubInsightFiltersResourceDetailsOther" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther(
  comparison: str,
  key: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceId <a name="SecurityhubInsightFiltersResourceId" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceId(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourcePartition <a name="SecurityhubInsightFiltersResourcePartition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourcePartition(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceRegion <a name="SecurityhubInsightFiltersResourceRegion" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceRegion(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceTags <a name="SecurityhubInsightFiltersResourceTags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceTags(
  comparison: str,
  key: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersResourceType <a name="SecurityhubInsightFiltersResourceType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceType(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersSeverityLabel <a name="SecurityhubInsightFiltersSeverityLabel" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersSeverityLabel(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersSourceUrl <a name="SecurityhubInsightFiltersSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersSourceUrl(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorCategory <a name="SecurityhubInsightFiltersThreatIntelIndicatorCategory" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt(
  date_range: SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange <a name="SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorSource <a name="SecurityhubInsightFiltersThreatIntelIndicatorSource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl <a name="SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorType <a name="SecurityhubInsightFiltersThreatIntelIndicatorType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersThreatIntelIndicatorValue <a name="SecurityhubInsightFiltersThreatIntelIndicatorValue" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersTitle <a name="SecurityhubInsightFiltersTitle" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersTitle(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersType <a name="SecurityhubInsightFiltersType" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersType(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersUpdatedAt <a name="SecurityhubInsightFiltersUpdatedAt" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersUpdatedAt(
  date_range: SecurityhubInsightFiltersUpdatedAtDateRange = None,
  end: str = None,
  start: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a></code> | date_range block. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end">end</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end \| SecurityhubInsight#end}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start">start</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start \| SecurityhubInsight#start}. |

---

##### `date_range`<sup>Optional</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersUpdatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange">SecurityhubInsightFiltersUpdatedAtDateRange</a>

date_range block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#date_range | SecurityhubInsight#date_range}

---

##### `end`<sup>Optional</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.end"></a>

```python
end: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#end | SecurityhubInsight#end}.

---

##### `start`<sup>Optional</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt.property.start"></a>

```python
start: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#start | SecurityhubInsight#start}.

---

### SecurityhubInsightFiltersUpdatedAtDateRange <a name="SecurityhubInsightFiltersUpdatedAtDateRange" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange(
  unit: str,
  value: typing.Union[int, float]
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit">unit</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit \| SecurityhubInsight#unit}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value">value</a></code> | <code>typing.Union[int, float]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.unit"></a>

```python
unit: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAtDateRange.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersUserDefinedValues <a name="SecurityhubInsightFiltersUserDefinedValues" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersUserDefinedValues(
  comparison: str,
  key: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.key">key</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key \| SecurityhubInsight#key}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.key"></a>

```python
key: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#key | SecurityhubInsight#key}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersVerificationState <a name="SecurityhubInsightFiltersVerificationState" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersVerificationState(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

### SecurityhubInsightFiltersWorkflowStatus <a name="SecurityhubInsightFiltersWorkflowStatus" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersWorkflowStatus(
  comparison: str,
  value: str
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison">comparison</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison \| SecurityhubInsight#comparison}. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value">value</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value \| SecurityhubInsight#value}. |

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#comparison | SecurityhubInsight#comparison}.

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus.property.value"></a>

```python
value: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

## Classes <a name="Classes" id="Classes"></a>

### SecurityhubInsightFiltersConfidenceList <a name="SecurityhubInsightFiltersConfidenceList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersConfidenceList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersConfidenceOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersConfidence]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]

---


### SecurityhubInsightFiltersConfidenceOutputReference <a name="SecurityhubInsightFiltersConfidenceOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq">reset_eq</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte">reset_gte</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte">reset_lte</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `reset_eq` <a name="reset_eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetEq"></a>

```python
def reset_eq() -> None
```

##### `reset_gte` <a name="reset_gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetGte"></a>

```python
def reset_gte() -> None
```

##### `reset_lte` <a name="reset_lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.resetLte"></a>

```python
def reset_lte() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput">eq_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput">gte_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput">lte_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq">eq</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte">gte</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte">lte</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `eq_input`<sup>Optional</sup> <a name="eq_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eqInput"></a>

```python
eq_input: str
```

- *Type:* str

---

##### `gte_input`<sup>Optional</sup> <a name="gte_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gteInput"></a>

```python
gte_input: str
```

- *Type:* str

---

##### `lte_input`<sup>Optional</sup> <a name="lte_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lteInput"></a>

```python
lte_input: str
```

- *Type:* str

---

##### `eq`<sup>Required</sup> <a name="eq" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.eq"></a>

```python
eq: str
```

- *Type:* str

---

##### `gte`<sup>Required</sup> <a name="gte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.gte"></a>

```python
gte: str
```

- *Type:* str

---

##### `lte`<sup>Required</sup> <a name="lte" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.lte"></a>

```python
lte: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersConfidence
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>

---


### SecurityhubInsightFiltersCreatedAtDateRangeOutputReference <a name="SecurityhubInsightFiltersCreatedAtDateRangeOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput">unit_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput">value_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit">unit</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value">value</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `unit_input`<sup>Optional</sup> <a name="unit_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unitInput"></a>

```python
unit_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.valueInput"></a>

```python
value_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.unit"></a>

```python
unit: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.value"></a>

```python
value: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference.property.internalValue"></a>

```python
internal_value: SecurityhubInsightFiltersCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---


### SecurityhubInsightFiltersCreatedAtList <a name="SecurityhubInsightFiltersCreatedAtList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCreatedAtList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersCreatedAtOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]

---


### SecurityhubInsightFiltersCreatedAtOutputReference <a name="SecurityhubInsightFiltersCreatedAtOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange">put_date_range</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange">reset_date_range</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd">reset_end</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart">reset_start</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_date_range` <a name="put_date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange"></a>

```python
def put_date_range(
  unit: str,
  value: typing.Union[int, float]
) -> None
```

###### `unit`<sup>Required</sup> <a name="unit" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.unit"></a>

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#unit | SecurityhubInsight#unit}.

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.putDateRange.parameter.value"></a>

- *Type:* typing.Union[int, float]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs/resources/securityhub_insight#value | SecurityhubInsight#value}.

---

##### `reset_date_range` <a name="reset_date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetDateRange"></a>

```python
def reset_date_range() -> None
```

##### `reset_end` <a name="reset_end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetEnd"></a>

```python
def reset_end() -> None
```

##### `reset_start` <a name="reset_start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.resetStart"></a>

```python
def reset_start() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange">date_range</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput">date_range_input</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput">end_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput">start_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end">end</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start">start</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `date_range`<sup>Required</sup> <a name="date_range" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRange"></a>

```python
date_range: SecurityhubInsightFiltersCreatedAtDateRangeOutputReference
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRangeOutputReference">SecurityhubInsightFiltersCreatedAtDateRangeOutputReference</a>

---

##### `date_range_input`<sup>Optional</sup> <a name="date_range_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.dateRangeInput"></a>

```python
date_range_input: SecurityhubInsightFiltersCreatedAtDateRange
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtDateRange">SecurityhubInsightFiltersCreatedAtDateRange</a>

---

##### `end_input`<sup>Optional</sup> <a name="end_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.endInput"></a>

```python
end_input: str
```

- *Type:* str

---

##### `start_input`<sup>Optional</sup> <a name="start_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.startInput"></a>

```python
start_input: str
```

- *Type:* str

---

##### `end`<sup>Required</sup> <a name="end" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.end"></a>

```python
end: str
```

- *Type:* str

---

##### `start`<sup>Required</sup> <a name="start" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.start"></a>

```python
start: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersCreatedAt
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>

---


### SecurityhubInsightFiltersIdList <a name="SecurityhubInsightFiltersIdList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersIdList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersIdOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]

---


### SecurityhubInsightFiltersIdOutputReference <a name="SecurityhubInsightFiltersIdOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersIdOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput">comparison_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison">comparison</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comparison_input`<sup>Optional</sup> <a name="comparison_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparisonInput"></a>

```python
comparison_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersId
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>

---


### SecurityhubInsightFiltersKeywordList <a name="SecurityhubInsightFiltersKeywordList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersKeywordList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersKeywordOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersKeyword]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]

---


### SecurityhubInsightFiltersKeywordOutputReference <a name="SecurityhubInsightFiltersKeywordOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersKeyword
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>

---


### SecurityhubInsightFiltersNetworkSourceIpv4List <a name="SecurityhubInsightFiltersNetworkSourceIpv4List" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersNetworkSourceIpv4OutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]

---


### SecurityhubInsightFiltersNetworkSourceIpv4OutputReference <a name="SecurityhubInsightFiltersNetworkSourceIpv4OutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidrInput">cidr_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidr">cidr</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `cidr_input`<sup>Optional</sup> <a name="cidr_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidrInput"></a>

```python
cidr_input: str
```

- *Type:* str

---

##### `cidr`<sup>Required</sup> <a name="cidr" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.cidr"></a>

```python
cidr: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4OutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersNetworkSourceIpv4
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>

---


### SecurityhubInsightFiltersOutputReference <a name="SecurityhubInsightFiltersOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId">put_aws_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName">put_aws_account_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName">put_company_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId">put_compliance_associated_standards_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId">put_compliance_security_control_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName">put_compliance_security_control_parameters_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue">put_compliance_security_control_parameters_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus">put_compliance_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence">put_confidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt">put_created_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality">put_criticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription">put_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence">put_finding_provider_fields_confidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality">put_finding_provider_fields_criticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId">put_finding_provider_fields_related_findings_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn">put_finding_provider_fields_related_findings_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel">put_finding_provider_fields_severity_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal">put_finding_provider_fields_severity_original</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes">put_finding_provider_fields_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt">put_first_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId">put_generator_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId">put_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword">put_keyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt">put_last_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName">put_malware_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath">put_malware_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState">put_malware_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType">put_malware_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain">put_network_destination_domain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4">put_network_destination_ipv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6">put_network_destination_ipv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort">put_network_destination_port</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection">put_network_direction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol">put_network_protocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain">put_network_source_domain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4">put_network_source_ipv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6">put_network_source_ipv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac">put_network_source_mac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort">put_network_source_port</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText">put_note_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt">put_note_updated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy">put_note_updated_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt">put_process_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName">put_process_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid">put_process_parent_pid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath">put_process_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid">put_process_pid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt">put_process_terminated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn">put_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields">put_product_fields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName">put_product_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText">put_recommendation_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState">put_record_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId">put_related_findings_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn">put_related_findings_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn">put_resource_aws_ec2_instance_iam_instance_profile_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId">put_resource_aws_ec2_instance_image_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses">put_resource_aws_ec2_instance_ipv4_addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses">put_resource_aws_ec2_instance_ipv6_addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName">put_resource_aws_ec2_instance_key_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt">put_resource_aws_ec2_instance_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId">put_resource_aws_ec2_instance_subnet_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType">put_resource_aws_ec2_instance_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId">put_resource_aws_ec2_instance_vpc_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt">put_resource_aws_iam_access_key_created_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus">put_resource_aws_iam_access_key_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName">put_resource_aws_iam_access_key_user_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId">put_resource_aws_s3_bucket_owner_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName">put_resource_aws_s3_bucket_owner_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId">put_resource_container_image_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName">put_resource_container_image_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt">put_resource_container_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName">put_resource_container_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther">put_resource_details_other</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId">put_resource_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition">put_resource_partition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion">put_resource_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags">put_resource_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType">put_resource_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel">put_severity_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl">put_source_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory">put_threat_intel_indicator_category</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt">put_threat_intel_indicator_last_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource">put_threat_intel_indicator_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl">put_threat_intel_indicator_source_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType">put_threat_intel_indicator_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue">put_threat_intel_indicator_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle">put_title</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType">put_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt">put_updated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues">put_user_defined_values</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState">put_verification_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus">put_workflow_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId">reset_aws_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName">reset_aws_account_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName">reset_company_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId">reset_compliance_associated_standards_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId">reset_compliance_security_control_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName">reset_compliance_security_control_parameters_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue">reset_compliance_security_control_parameters_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus">reset_compliance_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence">reset_confidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt">reset_created_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality">reset_criticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription">reset_description</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence">reset_finding_provider_fields_confidence</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality">reset_finding_provider_fields_criticality</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId">reset_finding_provider_fields_related_findings_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn">reset_finding_provider_fields_related_findings_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel">reset_finding_provider_fields_severity_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal">reset_finding_provider_fields_severity_original</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes">reset_finding_provider_fields_types</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt">reset_first_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId">reset_generator_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId">reset_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword">reset_keyword</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt">reset_last_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName">reset_malware_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath">reset_malware_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState">reset_malware_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType">reset_malware_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain">reset_network_destination_domain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv4">reset_network_destination_ipv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv6">reset_network_destination_ipv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort">reset_network_destination_port</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection">reset_network_direction</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol">reset_network_protocol</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain">reset_network_source_domain</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv4">reset_network_source_ipv4</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv6">reset_network_source_ipv6</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac">reset_network_source_mac</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort">reset_network_source_port</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText">reset_note_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt">reset_note_updated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy">reset_note_updated_by</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt">reset_process_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName">reset_process_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid">reset_process_parent_pid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath">reset_process_path</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid">reset_process_pid</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt">reset_process_terminated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn">reset_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields">reset_product_fields</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName">reset_product_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText">reset_recommendation_text</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState">reset_record_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId">reset_related_findings_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn">reset_related_findings_product_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn">reset_resource_aws_ec2_instance_iam_instance_profile_arn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId">reset_resource_aws_ec2_instance_image_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv4Addresses">reset_resource_aws_ec2_instance_ipv4_addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv6Addresses">reset_resource_aws_ec2_instance_ipv6_addresses</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName">reset_resource_aws_ec2_instance_key_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt">reset_resource_aws_ec2_instance_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId">reset_resource_aws_ec2_instance_subnet_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType">reset_resource_aws_ec2_instance_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId">reset_resource_aws_ec2_instance_vpc_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt">reset_resource_aws_iam_access_key_created_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus">reset_resource_aws_iam_access_key_status</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName">reset_resource_aws_iam_access_key_user_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId">reset_resource_aws_s3_bucket_owner_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName">reset_resource_aws_s3_bucket_owner_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId">reset_resource_container_image_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName">reset_resource_container_image_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt">reset_resource_container_launched_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName">reset_resource_container_name</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther">reset_resource_details_other</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId">reset_resource_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition">reset_resource_partition</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion">reset_resource_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags">reset_resource_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType">reset_resource_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel">reset_severity_label</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl">reset_source_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory">reset_threat_intel_indicator_category</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt">reset_threat_intel_indicator_last_observed_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource">reset_threat_intel_indicator_source</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl">reset_threat_intel_indicator_source_url</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType">reset_threat_intel_indicator_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue">reset_threat_intel_indicator_value</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle">reset_title</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType">reset_type</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt">reset_updated_at</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedValues">reset_user_defined_values</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState">reset_verification_state</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus">reset_workflow_status</a></code> | *No description.* |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `put_aws_account_id` <a name="put_aws_account_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId"></a>

```python
def put_aws_account_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]

---

##### `put_aws_account_name` <a name="put_aws_account_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName"></a>

```python
def put_aws_account_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putAwsAccountName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]

---

##### `put_company_name` <a name="put_company_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName"></a>

```python
def put_company_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersCompanyName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCompanyName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]

---

##### `put_compliance_associated_standards_id` <a name="put_compliance_associated_standards_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId"></a>

```python
def put_compliance_associated_standards_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceAssociatedStandardsId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceAssociatedStandardsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]

---

##### `put_compliance_security_control_id` <a name="put_compliance_security_control_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId"></a>

```python
def put_compliance_security_control_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]

---

##### `put_compliance_security_control_parameters_name` <a name="put_compliance_security_control_parameters_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName"></a>

```python
def put_compliance_security_control_parameters_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]

---

##### `put_compliance_security_control_parameters_value` <a name="put_compliance_security_control_parameters_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue"></a>

```python
def put_compliance_security_control_parameters_value(
  value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersValue]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceSecurityControlParametersValue.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]

---

##### `put_compliance_status` <a name="put_compliance_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus"></a>

```python
def put_compliance_status(
  value: IResolvable | typing.List[SecurityhubInsightFiltersComplianceStatus]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putComplianceStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]

---

##### `put_confidence` <a name="put_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence"></a>

```python
def put_confidence(
  value: IResolvable | typing.List[SecurityhubInsightFiltersConfidence]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putConfidence.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]

---

##### `put_created_at` <a name="put_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt"></a>

```python
def put_created_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCreatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]

---

##### `put_criticality` <a name="put_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality"></a>

```python
def put_criticality(
  value: IResolvable | typing.List[SecurityhubInsightFiltersCriticality]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putCriticality.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]

---

##### `put_description` <a name="put_description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription"></a>

```python
def put_description(
  value: IResolvable | typing.List[SecurityhubInsightFiltersDescription]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putDescription.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]

---

##### `put_finding_provider_fields_confidence` <a name="put_finding_provider_fields_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence"></a>

```python
def put_finding_provider_fields_confidence(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsConfidence]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsConfidence.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]

---

##### `put_finding_provider_fields_criticality` <a name="put_finding_provider_fields_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality"></a>

```python
def put_finding_provider_fields_criticality(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsCriticality]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsCriticality.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]

---

##### `put_finding_provider_fields_related_findings_id` <a name="put_finding_provider_fields_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId"></a>

```python
def put_finding_provider_fields_related_findings_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]

---

##### `put_finding_provider_fields_related_findings_product_arn` <a name="put_finding_provider_fields_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn"></a>

```python
def put_finding_provider_fields_related_findings_product_arn(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsRelatedFindingsProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]

---

##### `put_finding_provider_fields_severity_label` <a name="put_finding_provider_fields_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel"></a>

```python
def put_finding_provider_fields_severity_label(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityLabel.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]

---

##### `put_finding_provider_fields_severity_original` <a name="put_finding_provider_fields_severity_original" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal"></a>

```python
def put_finding_provider_fields_severity_original(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsSeverityOriginal.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]

---

##### `put_finding_provider_fields_types` <a name="put_finding_provider_fields_types" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes"></a>

```python
def put_finding_provider_fields_types(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsTypes]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFindingProviderFieldsTypes.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]

---

##### `put_first_observed_at` <a name="put_first_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt"></a>

```python
def put_first_observed_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersFirstObservedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putFirstObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]

---

##### `put_generator_id` <a name="put_generator_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId"></a>

```python
def put_generator_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersGeneratorId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putGeneratorId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]

---

##### `put_id` <a name="put_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId"></a>

```python
def put_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]

---

##### `put_keyword` <a name="put_keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword"></a>

```python
def put_keyword(
  value: IResolvable | typing.List[SecurityhubInsightFiltersKeyword]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putKeyword.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]

---

##### `put_last_observed_at` <a name="put_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt"></a>

```python
def put_last_observed_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersLastObservedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putLastObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]

---

##### `put_malware_name` <a name="put_malware_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName"></a>

```python
def put_malware_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersMalwareName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]

---

##### `put_malware_path` <a name="put_malware_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath"></a>

```python
def put_malware_path(
  value: IResolvable | typing.List[SecurityhubInsightFiltersMalwarePath]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwarePath.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]

---

##### `put_malware_state` <a name="put_malware_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState"></a>

```python
def put_malware_state(
  value: IResolvable | typing.List[SecurityhubInsightFiltersMalwareState]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareState.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]

---

##### `put_malware_type` <a name="put_malware_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType"></a>

```python
def put_malware_type(
  value: IResolvable | typing.List[SecurityhubInsightFiltersMalwareType]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putMalwareType.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]

---

##### `put_network_destination_domain` <a name="put_network_destination_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain"></a>

```python
def put_network_destination_domain(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationDomain]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationDomain.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]

---

##### `put_network_destination_ipv4` <a name="put_network_destination_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4"></a>

```python
def put_network_destination_ipv4(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv4]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv4.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]

---

##### `put_network_destination_ipv6` <a name="put_network_destination_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6"></a>

```python
def put_network_destination_ipv6(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv6]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationIpv6.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]

---

##### `put_network_destination_port` <a name="put_network_destination_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort"></a>

```python
def put_network_destination_port(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationPort]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDestinationPort.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]

---

##### `put_network_direction` <a name="put_network_direction" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection"></a>

```python
def put_network_direction(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDirection]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkDirection.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]

---

##### `put_network_protocol` <a name="put_network_protocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol"></a>

```python
def put_network_protocol(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkProtocol]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkProtocol.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]

---

##### `put_network_source_domain` <a name="put_network_source_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain"></a>

```python
def put_network_source_domain(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceDomain]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceDomain.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]

---

##### `put_network_source_ipv4` <a name="put_network_source_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4"></a>

```python
def put_network_source_ipv4(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv4.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]

---

##### `put_network_source_ipv6` <a name="put_network_source_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6"></a>

```python
def put_network_source_ipv6(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv6]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceIpv6.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]

---

##### `put_network_source_mac` <a name="put_network_source_mac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac"></a>

```python
def put_network_source_mac(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceMac]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourceMac.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]

---

##### `put_network_source_port` <a name="put_network_source_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort"></a>

```python
def put_network_source_port(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourcePort]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNetworkSourcePort.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]

---

##### `put_note_text` <a name="put_note_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText"></a>

```python
def put_note_text(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNoteText]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteText.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]

---

##### `put_note_updated_at` <a name="put_note_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt"></a>

```python
def put_note_updated_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]

---

##### `put_note_updated_by` <a name="put_note_updated_by" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy"></a>

```python
def put_note_updated_by(
  value: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedBy]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putNoteUpdatedBy.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]

---

##### `put_process_launched_at` <a name="put_process_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt"></a>

```python
def put_process_launched_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessLaunchedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]

---

##### `put_process_name` <a name="put_process_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName"></a>

```python
def put_process_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]

---

##### `put_process_parent_pid` <a name="put_process_parent_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid"></a>

```python
def put_process_parent_pid(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessParentPid]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessParentPid.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]

---

##### `put_process_path` <a name="put_process_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath"></a>

```python
def put_process_path(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessPath]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPath.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]

---

##### `put_process_pid` <a name="put_process_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid"></a>

```python
def put_process_pid(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessPid]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessPid.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]

---

##### `put_process_terminated_at` <a name="put_process_terminated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt"></a>

```python
def put_process_terminated_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProcessTerminatedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProcessTerminatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]

---

##### `put_product_arn` <a name="put_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn"></a>

```python
def put_product_arn(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProductArn]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]

---

##### `put_product_fields` <a name="put_product_fields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields"></a>

```python
def put_product_fields(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProductFields]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductFields.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]

---

##### `put_product_name` <a name="put_product_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName"></a>

```python
def put_product_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersProductName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putProductName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]

---

##### `put_recommendation_text` <a name="put_recommendation_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText"></a>

```python
def put_recommendation_text(
  value: IResolvable | typing.List[SecurityhubInsightFiltersRecommendationText]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecommendationText.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]

---

##### `put_record_state` <a name="put_record_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState"></a>

```python
def put_record_state(
  value: IResolvable | typing.List[SecurityhubInsightFiltersRecordState]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRecordState.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]

---

##### `put_related_findings_id` <a name="put_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId"></a>

```python
def put_related_findings_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]

---

##### `put_related_findings_product_arn` <a name="put_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn"></a>

```python
def put_related_findings_product_arn(
  value: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsProductArn]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putRelatedFindingsProductArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]

---

##### `put_resource_aws_ec2_instance_iam_instance_profile_arn` <a name="put_resource_aws_ec2_instance_iam_instance_profile_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```python
def put_resource_aws_ec2_instance_iam_instance_profile_arn(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIamInstanceProfileArn.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]

---

##### `put_resource_aws_ec2_instance_image_id` <a name="put_resource_aws_ec2_instance_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId"></a>

```python
def put_resource_aws_ec2_instance_image_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceImageId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceImageId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]

---

##### `put_resource_aws_ec2_instance_ipv4_addresses` <a name="put_resource_aws_ec2_instance_ipv4_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses"></a>

```python
def put_resource_aws_ec2_instance_ipv4_addresses(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv4Addresses.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]

---

##### `put_resource_aws_ec2_instance_ipv6_addresses` <a name="put_resource_aws_ec2_instance_ipv6_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses"></a>

```python
def put_resource_aws_ec2_instance_ipv6_addresses(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceIpv6Addresses.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]

---

##### `put_resource_aws_ec2_instance_key_name` <a name="put_resource_aws_ec2_instance_key_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName"></a>

```python
def put_resource_aws_ec2_instance_key_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceKeyName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]

---

##### `put_resource_aws_ec2_instance_launched_at` <a name="put_resource_aws_ec2_instance_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt"></a>

```python
def put_resource_aws_ec2_instance_launched_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]

---

##### `put_resource_aws_ec2_instance_subnet_id` <a name="put_resource_aws_ec2_instance_subnet_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId"></a>

```python
def put_resource_aws_ec2_instance_subnet_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceSubnetId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]

---

##### `put_resource_aws_ec2_instance_type` <a name="put_resource_aws_ec2_instance_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType"></a>

```python
def put_resource_aws_ec2_instance_type(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceType]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceType.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]

---

##### `put_resource_aws_ec2_instance_vpc_id` <a name="put_resource_aws_ec2_instance_vpc_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId"></a>

```python
def put_resource_aws_ec2_instance_vpc_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsEc2InstanceVpcId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]

---

##### `put_resource_aws_iam_access_key_created_at` <a name="put_resource_aws_iam_access_key_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt"></a>

```python
def put_resource_aws_iam_access_key_created_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyCreatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]

---

##### `put_resource_aws_iam_access_key_status` <a name="put_resource_aws_iam_access_key_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus"></a>

```python
def put_resource_aws_iam_access_key_status(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]

---

##### `put_resource_aws_iam_access_key_user_name` <a name="put_resource_aws_iam_access_key_user_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName"></a>

```python
def put_resource_aws_iam_access_key_user_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsIamAccessKeyUserName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]

---

##### `put_resource_aws_s3_bucket_owner_id` <a name="put_resource_aws_s3_bucket_owner_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId"></a>

```python
def put_resource_aws_s3_bucket_owner_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]

---

##### `put_resource_aws_s3_bucket_owner_name` <a name="put_resource_aws_s3_bucket_owner_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName"></a>

```python
def put_resource_aws_s3_bucket_owner_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceAwsS3BucketOwnerName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]

---

##### `put_resource_container_image_id` <a name="put_resource_container_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId"></a>

```python
def put_resource_container_image_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]

---

##### `put_resource_container_image_name` <a name="put_resource_container_image_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName"></a>

```python
def put_resource_container_image_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerImageName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]

---

##### `put_resource_container_launched_at` <a name="put_resource_container_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt"></a>

```python
def put_resource_container_launched_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerLaunchedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerLaunchedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]

---

##### `put_resource_container_name` <a name="put_resource_container_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName"></a>

```python
def put_resource_container_name(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerName]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceContainerName.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]

---

##### `put_resource_details_other` <a name="put_resource_details_other" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther"></a>

```python
def put_resource_details_other(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceDetailsOther]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceDetailsOther.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]

---

##### `put_resource_id` <a name="put_resource_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId"></a>

```python
def put_resource_id(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceId]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceId.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]

---

##### `put_resource_partition` <a name="put_resource_partition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition"></a>

```python
def put_resource_partition(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourcePartition]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourcePartition.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]

---

##### `put_resource_region` <a name="put_resource_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion"></a>

```python
def put_resource_region(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceRegion]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceRegion.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]

---

##### `put_resource_tags` <a name="put_resource_tags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags"></a>

```python
def put_resource_tags(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceTags.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]

---

##### `put_resource_type` <a name="put_resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType"></a>

```python
def put_resource_type(
  value: IResolvable | typing.List[SecurityhubInsightFiltersResourceType]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putResourceType.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]

---

##### `put_severity_label` <a name="put_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel"></a>

```python
def put_severity_label(
  value: IResolvable | typing.List[SecurityhubInsightFiltersSeverityLabel]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSeverityLabel.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]

---

##### `put_source_url` <a name="put_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl"></a>

```python
def put_source_url(
  value: IResolvable | typing.List[SecurityhubInsightFiltersSourceUrl]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putSourceUrl.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]

---

##### `put_threat_intel_indicator_category` <a name="put_threat_intel_indicator_category" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory"></a>

```python
def put_threat_intel_indicator_category(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorCategory]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorCategory.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]

---

##### `put_threat_intel_indicator_last_observed_at` <a name="put_threat_intel_indicator_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt"></a>

```python
def put_threat_intel_indicator_last_observed_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorLastObservedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]

---

##### `put_threat_intel_indicator_source` <a name="put_threat_intel_indicator_source" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource"></a>

```python
def put_threat_intel_indicator_source(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSource]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSource.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]

---

##### `put_threat_intel_indicator_source_url` <a name="put_threat_intel_indicator_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl"></a>

```python
def put_threat_intel_indicator_source_url(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorSourceUrl.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]

---

##### `put_threat_intel_indicator_type` <a name="put_threat_intel_indicator_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType"></a>

```python
def put_threat_intel_indicator_type(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorType]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorType.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]

---

##### `put_threat_intel_indicator_value` <a name="put_threat_intel_indicator_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue"></a>

```python
def put_threat_intel_indicator_value(
  value: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorValue]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putThreatIntelIndicatorValue.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]

---

##### `put_title` <a name="put_title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle"></a>

```python
def put_title(
  value: IResolvable | typing.List[SecurityhubInsightFiltersTitle]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putTitle.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]

---

##### `put_type` <a name="put_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType"></a>

```python
def put_type(
  value: IResolvable | typing.List[SecurityhubInsightFiltersType]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putType.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]

---

##### `put_updated_at` <a name="put_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt"></a>

```python
def put_updated_at(
  value: IResolvable | typing.List[SecurityhubInsightFiltersUpdatedAt]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUpdatedAt.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]

---

##### `put_user_defined_values` <a name="put_user_defined_values" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues"></a>

```python
def put_user_defined_values(
  value: IResolvable | typing.List[SecurityhubInsightFiltersUserDefinedValues]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putUserDefinedValues.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]

---

##### `put_verification_state` <a name="put_verification_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState"></a>

```python
def put_verification_state(
  value: IResolvable | typing.List[SecurityhubInsightFiltersVerificationState]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putVerificationState.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]

---

##### `put_workflow_status` <a name="put_workflow_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus"></a>

```python
def put_workflow_status(
  value: IResolvable | typing.List[SecurityhubInsightFiltersWorkflowStatus]
) -> None
```

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.putWorkflowStatus.parameter.value"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]

---

##### `reset_aws_account_id` <a name="reset_aws_account_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountId"></a>

```python
def reset_aws_account_id() -> None
```

##### `reset_aws_account_name` <a name="reset_aws_account_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetAwsAccountName"></a>

```python
def reset_aws_account_name() -> None
```

##### `reset_company_name` <a name="reset_company_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCompanyName"></a>

```python
def reset_company_name() -> None
```

##### `reset_compliance_associated_standards_id` <a name="reset_compliance_associated_standards_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceAssociatedStandardsId"></a>

```python
def reset_compliance_associated_standards_id() -> None
```

##### `reset_compliance_security_control_id` <a name="reset_compliance_security_control_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlId"></a>

```python
def reset_compliance_security_control_id() -> None
```

##### `reset_compliance_security_control_parameters_name` <a name="reset_compliance_security_control_parameters_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersName"></a>

```python
def reset_compliance_security_control_parameters_name() -> None
```

##### `reset_compliance_security_control_parameters_value` <a name="reset_compliance_security_control_parameters_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceSecurityControlParametersValue"></a>

```python
def reset_compliance_security_control_parameters_value() -> None
```

##### `reset_compliance_status` <a name="reset_compliance_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetComplianceStatus"></a>

```python
def reset_compliance_status() -> None
```

##### `reset_confidence` <a name="reset_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetConfidence"></a>

```python
def reset_confidence() -> None
```

##### `reset_created_at` <a name="reset_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCreatedAt"></a>

```python
def reset_created_at() -> None
```

##### `reset_criticality` <a name="reset_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetCriticality"></a>

```python
def reset_criticality() -> None
```

##### `reset_description` <a name="reset_description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetDescription"></a>

```python
def reset_description() -> None
```

##### `reset_finding_provider_fields_confidence` <a name="reset_finding_provider_fields_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsConfidence"></a>

```python
def reset_finding_provider_fields_confidence() -> None
```

##### `reset_finding_provider_fields_criticality` <a name="reset_finding_provider_fields_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsCriticality"></a>

```python
def reset_finding_provider_fields_criticality() -> None
```

##### `reset_finding_provider_fields_related_findings_id` <a name="reset_finding_provider_fields_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsId"></a>

```python
def reset_finding_provider_fields_related_findings_id() -> None
```

##### `reset_finding_provider_fields_related_findings_product_arn` <a name="reset_finding_provider_fields_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsRelatedFindingsProductArn"></a>

```python
def reset_finding_provider_fields_related_findings_product_arn() -> None
```

##### `reset_finding_provider_fields_severity_label` <a name="reset_finding_provider_fields_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityLabel"></a>

```python
def reset_finding_provider_fields_severity_label() -> None
```

##### `reset_finding_provider_fields_severity_original` <a name="reset_finding_provider_fields_severity_original" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsSeverityOriginal"></a>

```python
def reset_finding_provider_fields_severity_original() -> None
```

##### `reset_finding_provider_fields_types` <a name="reset_finding_provider_fields_types" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFindingProviderFieldsTypes"></a>

```python
def reset_finding_provider_fields_types() -> None
```

##### `reset_first_observed_at` <a name="reset_first_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetFirstObservedAt"></a>

```python
def reset_first_observed_at() -> None
```

##### `reset_generator_id` <a name="reset_generator_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetGeneratorId"></a>

```python
def reset_generator_id() -> None
```

##### `reset_id` <a name="reset_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetId"></a>

```python
def reset_id() -> None
```

##### `reset_keyword` <a name="reset_keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetKeyword"></a>

```python
def reset_keyword() -> None
```

##### `reset_last_observed_at` <a name="reset_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetLastObservedAt"></a>

```python
def reset_last_observed_at() -> None
```

##### `reset_malware_name` <a name="reset_malware_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareName"></a>

```python
def reset_malware_name() -> None
```

##### `reset_malware_path` <a name="reset_malware_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwarePath"></a>

```python
def reset_malware_path() -> None
```

##### `reset_malware_state` <a name="reset_malware_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareState"></a>

```python
def reset_malware_state() -> None
```

##### `reset_malware_type` <a name="reset_malware_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetMalwareType"></a>

```python
def reset_malware_type() -> None
```

##### `reset_network_destination_domain` <a name="reset_network_destination_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationDomain"></a>

```python
def reset_network_destination_domain() -> None
```

##### `reset_network_destination_ipv4` <a name="reset_network_destination_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv4"></a>

```python
def reset_network_destination_ipv4() -> None
```

##### `reset_network_destination_ipv6` <a name="reset_network_destination_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationIpv6"></a>

```python
def reset_network_destination_ipv6() -> None
```

##### `reset_network_destination_port` <a name="reset_network_destination_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDestinationPort"></a>

```python
def reset_network_destination_port() -> None
```

##### `reset_network_direction` <a name="reset_network_direction" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkDirection"></a>

```python
def reset_network_direction() -> None
```

##### `reset_network_protocol` <a name="reset_network_protocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkProtocol"></a>

```python
def reset_network_protocol() -> None
```

##### `reset_network_source_domain` <a name="reset_network_source_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceDomain"></a>

```python
def reset_network_source_domain() -> None
```

##### `reset_network_source_ipv4` <a name="reset_network_source_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv4"></a>

```python
def reset_network_source_ipv4() -> None
```

##### `reset_network_source_ipv6` <a name="reset_network_source_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceIpv6"></a>

```python
def reset_network_source_ipv6() -> None
```

##### `reset_network_source_mac` <a name="reset_network_source_mac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourceMac"></a>

```python
def reset_network_source_mac() -> None
```

##### `reset_network_source_port` <a name="reset_network_source_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNetworkSourcePort"></a>

```python
def reset_network_source_port() -> None
```

##### `reset_note_text` <a name="reset_note_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteText"></a>

```python
def reset_note_text() -> None
```

##### `reset_note_updated_at` <a name="reset_note_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedAt"></a>

```python
def reset_note_updated_at() -> None
```

##### `reset_note_updated_by` <a name="reset_note_updated_by" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetNoteUpdatedBy"></a>

```python
def reset_note_updated_by() -> None
```

##### `reset_process_launched_at` <a name="reset_process_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessLaunchedAt"></a>

```python
def reset_process_launched_at() -> None
```

##### `reset_process_name` <a name="reset_process_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessName"></a>

```python
def reset_process_name() -> None
```

##### `reset_process_parent_pid` <a name="reset_process_parent_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessParentPid"></a>

```python
def reset_process_parent_pid() -> None
```

##### `reset_process_path` <a name="reset_process_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPath"></a>

```python
def reset_process_path() -> None
```

##### `reset_process_pid` <a name="reset_process_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessPid"></a>

```python
def reset_process_pid() -> None
```

##### `reset_process_terminated_at` <a name="reset_process_terminated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProcessTerminatedAt"></a>

```python
def reset_process_terminated_at() -> None
```

##### `reset_product_arn` <a name="reset_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductArn"></a>

```python
def reset_product_arn() -> None
```

##### `reset_product_fields` <a name="reset_product_fields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductFields"></a>

```python
def reset_product_fields() -> None
```

##### `reset_product_name` <a name="reset_product_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetProductName"></a>

```python
def reset_product_name() -> None
```

##### `reset_recommendation_text` <a name="reset_recommendation_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecommendationText"></a>

```python
def reset_recommendation_text() -> None
```

##### `reset_record_state` <a name="reset_record_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRecordState"></a>

```python
def reset_record_state() -> None
```

##### `reset_related_findings_id` <a name="reset_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsId"></a>

```python
def reset_related_findings_id() -> None
```

##### `reset_related_findings_product_arn` <a name="reset_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetRelatedFindingsProductArn"></a>

```python
def reset_related_findings_product_arn() -> None
```

##### `reset_resource_aws_ec2_instance_iam_instance_profile_arn` <a name="reset_resource_aws_ec2_instance_iam_instance_profile_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIamInstanceProfileArn"></a>

```python
def reset_resource_aws_ec2_instance_iam_instance_profile_arn() -> None
```

##### `reset_resource_aws_ec2_instance_image_id` <a name="reset_resource_aws_ec2_instance_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceImageId"></a>

```python
def reset_resource_aws_ec2_instance_image_id() -> None
```

##### `reset_resource_aws_ec2_instance_ipv4_addresses` <a name="reset_resource_aws_ec2_instance_ipv4_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv4Addresses"></a>

```python
def reset_resource_aws_ec2_instance_ipv4_addresses() -> None
```

##### `reset_resource_aws_ec2_instance_ipv6_addresses` <a name="reset_resource_aws_ec2_instance_ipv6_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceIpv6Addresses"></a>

```python
def reset_resource_aws_ec2_instance_ipv6_addresses() -> None
```

##### `reset_resource_aws_ec2_instance_key_name` <a name="reset_resource_aws_ec2_instance_key_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceKeyName"></a>

```python
def reset_resource_aws_ec2_instance_key_name() -> None
```

##### `reset_resource_aws_ec2_instance_launched_at` <a name="reset_resource_aws_ec2_instance_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceLaunchedAt"></a>

```python
def reset_resource_aws_ec2_instance_launched_at() -> None
```

##### `reset_resource_aws_ec2_instance_subnet_id` <a name="reset_resource_aws_ec2_instance_subnet_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceSubnetId"></a>

```python
def reset_resource_aws_ec2_instance_subnet_id() -> None
```

##### `reset_resource_aws_ec2_instance_type` <a name="reset_resource_aws_ec2_instance_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceType"></a>

```python
def reset_resource_aws_ec2_instance_type() -> None
```

##### `reset_resource_aws_ec2_instance_vpc_id` <a name="reset_resource_aws_ec2_instance_vpc_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsEc2InstanceVpcId"></a>

```python
def reset_resource_aws_ec2_instance_vpc_id() -> None
```

##### `reset_resource_aws_iam_access_key_created_at` <a name="reset_resource_aws_iam_access_key_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyCreatedAt"></a>

```python
def reset_resource_aws_iam_access_key_created_at() -> None
```

##### `reset_resource_aws_iam_access_key_status` <a name="reset_resource_aws_iam_access_key_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyStatus"></a>

```python
def reset_resource_aws_iam_access_key_status() -> None
```

##### `reset_resource_aws_iam_access_key_user_name` <a name="reset_resource_aws_iam_access_key_user_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsIamAccessKeyUserName"></a>

```python
def reset_resource_aws_iam_access_key_user_name() -> None
```

##### `reset_resource_aws_s3_bucket_owner_id` <a name="reset_resource_aws_s3_bucket_owner_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerId"></a>

```python
def reset_resource_aws_s3_bucket_owner_id() -> None
```

##### `reset_resource_aws_s3_bucket_owner_name` <a name="reset_resource_aws_s3_bucket_owner_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceAwsS3BucketOwnerName"></a>

```python
def reset_resource_aws_s3_bucket_owner_name() -> None
```

##### `reset_resource_container_image_id` <a name="reset_resource_container_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageId"></a>

```python
def reset_resource_container_image_id() -> None
```

##### `reset_resource_container_image_name` <a name="reset_resource_container_image_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerImageName"></a>

```python
def reset_resource_container_image_name() -> None
```

##### `reset_resource_container_launched_at` <a name="reset_resource_container_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerLaunchedAt"></a>

```python
def reset_resource_container_launched_at() -> None
```

##### `reset_resource_container_name` <a name="reset_resource_container_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceContainerName"></a>

```python
def reset_resource_container_name() -> None
```

##### `reset_resource_details_other` <a name="reset_resource_details_other" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceDetailsOther"></a>

```python
def reset_resource_details_other() -> None
```

##### `reset_resource_id` <a name="reset_resource_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceId"></a>

```python
def reset_resource_id() -> None
```

##### `reset_resource_partition` <a name="reset_resource_partition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourcePartition"></a>

```python
def reset_resource_partition() -> None
```

##### `reset_resource_region` <a name="reset_resource_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceRegion"></a>

```python
def reset_resource_region() -> None
```

##### `reset_resource_tags` <a name="reset_resource_tags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceTags"></a>

```python
def reset_resource_tags() -> None
```

##### `reset_resource_type` <a name="reset_resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetResourceType"></a>

```python
def reset_resource_type() -> None
```

##### `reset_severity_label` <a name="reset_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSeverityLabel"></a>

```python
def reset_severity_label() -> None
```

##### `reset_source_url` <a name="reset_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetSourceUrl"></a>

```python
def reset_source_url() -> None
```

##### `reset_threat_intel_indicator_category` <a name="reset_threat_intel_indicator_category" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorCategory"></a>

```python
def reset_threat_intel_indicator_category() -> None
```

##### `reset_threat_intel_indicator_last_observed_at` <a name="reset_threat_intel_indicator_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorLastObservedAt"></a>

```python
def reset_threat_intel_indicator_last_observed_at() -> None
```

##### `reset_threat_intel_indicator_source` <a name="reset_threat_intel_indicator_source" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSource"></a>

```python
def reset_threat_intel_indicator_source() -> None
```

##### `reset_threat_intel_indicator_source_url` <a name="reset_threat_intel_indicator_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorSourceUrl"></a>

```python
def reset_threat_intel_indicator_source_url() -> None
```

##### `reset_threat_intel_indicator_type` <a name="reset_threat_intel_indicator_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorType"></a>

```python
def reset_threat_intel_indicator_type() -> None
```

##### `reset_threat_intel_indicator_value` <a name="reset_threat_intel_indicator_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetThreatIntelIndicatorValue"></a>

```python
def reset_threat_intel_indicator_value() -> None
```

##### `reset_title` <a name="reset_title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetTitle"></a>

```python
def reset_title() -> None
```

##### `reset_type` <a name="reset_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetType"></a>

```python
def reset_type() -> None
```

##### `reset_updated_at` <a name="reset_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUpdatedAt"></a>

```python
def reset_updated_at() -> None
```

##### `reset_user_defined_values` <a name="reset_user_defined_values" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetUserDefinedValues"></a>

```python
def reset_user_defined_values() -> None
```

##### `reset_verification_state` <a name="reset_verification_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetVerificationState"></a>

```python
def reset_verification_state() -> None
```

##### `reset_workflow_status` <a name="reset_workflow_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.resetWorkflowStatus"></a>

```python
def reset_workflow_status() -> None
```


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId">aws_account_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName">aws_account_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName">company_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId">compliance_associated_standards_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId">compliance_security_control_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName">compliance_security_control_parameters_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue">compliance_security_control_parameters_value</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus">compliance_status</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence">confidence</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt">created_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality">criticality</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description">description</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence">finding_provider_fields_confidence</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality">finding_provider_fields_criticality</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId">finding_provider_fields_related_findings_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn">finding_provider_fields_related_findings_product_arn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel">finding_provider_fields_severity_label</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal">finding_provider_fields_severity_original</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes">finding_provider_fields_types</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt">first_observed_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId">generator_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id">id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword">keyword</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt">last_observed_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName">malware_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath">malware_path</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState">malware_state</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType">malware_type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain">network_destination_domain</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4">network_destination_ipv4</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6">network_destination_ipv6</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort">network_destination_port</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection">network_direction</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol">network_protocol</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain">network_source_domain</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4">network_source_ipv4</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6">network_source_ipv6</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac">network_source_mac</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort">network_source_port</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText">note_text</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt">note_updated_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy">note_updated_by</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt">process_launched_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName">process_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid">process_parent_pid</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath">process_path</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid">process_pid</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt">process_terminated_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn">product_arn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields">product_fields</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName">product_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText">recommendation_text</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState">record_state</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId">related_findings_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn">related_findings_product_arn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn">resource_aws_ec2_instance_iam_instance_profile_arn</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId">resource_aws_ec2_instance_image_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4Addresses">resource_aws_ec2_instance_ipv4_addresses</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6Addresses">resource_aws_ec2_instance_ipv6_addresses</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName">resource_aws_ec2_instance_key_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt">resource_aws_ec2_instance_launched_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId">resource_aws_ec2_instance_subnet_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType">resource_aws_ec2_instance_type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId">resource_aws_ec2_instance_vpc_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt">resource_aws_iam_access_key_created_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus">resource_aws_iam_access_key_status</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName">resource_aws_iam_access_key_user_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId">resource_aws_s3_bucket_owner_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName">resource_aws_s3_bucket_owner_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId">resource_container_image_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName">resource_container_image_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt">resource_container_launched_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName">resource_container_name</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther">resource_details_other</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId">resource_id</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition">resource_partition</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion">resource_region</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags">resource_tags</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType">resource_type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel">severity_label</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl">source_url</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory">threat_intel_indicator_category</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt">threat_intel_indicator_last_observed_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource">threat_intel_indicator_source</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl">threat_intel_indicator_source_url</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType">threat_intel_indicator_type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue">threat_intel_indicator_value</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title">title</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type">type</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt">updated_at</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValues">user_defined_values</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState">verification_state</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus">workflow_status</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput">aws_account_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput">aws_account_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput">company_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput">compliance_associated_standards_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput">compliance_security_control_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput">compliance_security_control_parameters_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput">compliance_security_control_parameters_value_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput">compliance_status_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput">confidence_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput">created_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput">criticality_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput">description_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput">finding_provider_fields_confidence_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput">finding_provider_fields_criticality_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput">finding_provider_fields_related_findings_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput">finding_provider_fields_related_findings_product_arn_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput">finding_provider_fields_severity_label_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput">finding_provider_fields_severity_original_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput">finding_provider_fields_types_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput">first_observed_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput">generator_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput">id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput">keyword_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput">last_observed_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput">malware_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput">malware_path_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput">malware_state_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput">malware_type_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput">network_destination_domain_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4Input">network_destination_ipv4_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6Input">network_destination_ipv6_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput">network_destination_port_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput">network_direction_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput">network_protocol_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput">network_source_domain_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4Input">network_source_ipv4_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6Input">network_source_ipv6_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput">network_source_mac_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput">network_source_port_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput">note_text_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput">note_updated_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput">note_updated_by_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput">process_launched_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput">process_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput">process_parent_pid_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput">process_path_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput">process_pid_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput">process_terminated_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput">product_arn_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput">product_fields_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput">product_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput">recommendation_text_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput">record_state_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput">related_findings_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput">related_findings_product_arn_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput">resource_aws_ec2_instance_iam_instance_profile_arn_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput">resource_aws_ec2_instance_image_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4AddressesInput">resource_aws_ec2_instance_ipv4_addresses_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6AddressesInput">resource_aws_ec2_instance_ipv6_addresses_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput">resource_aws_ec2_instance_key_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput">resource_aws_ec2_instance_launched_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput">resource_aws_ec2_instance_subnet_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput">resource_aws_ec2_instance_type_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput">resource_aws_ec2_instance_vpc_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput">resource_aws_iam_access_key_created_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput">resource_aws_iam_access_key_status_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput">resource_aws_iam_access_key_user_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput">resource_aws_s3_bucket_owner_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput">resource_aws_s3_bucket_owner_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput">resource_container_image_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput">resource_container_image_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput">resource_container_launched_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput">resource_container_name_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput">resource_details_other_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput">resource_id_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput">resource_partition_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput">resource_region_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput">resource_tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput">resource_type_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput">severity_label_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput">source_url_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput">threat_intel_indicator_category_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput">threat_intel_indicator_last_observed_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput">threat_intel_indicator_source_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput">threat_intel_indicator_source_url_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput">threat_intel_indicator_type_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput">threat_intel_indicator_value_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput">title_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput">type_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput">updated_at_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValuesInput">user_defined_values_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput">verification_state_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput">workflow_status_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue">internal_value</a></code> | <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `aws_account_id`<sup>Required</sup> <a name="aws_account_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountId"></a>

```python
aws_account_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `aws_account_name`<sup>Required</sup> <a name="aws_account_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountName"></a>

```python
aws_account_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `company_name`<sup>Required</sup> <a name="company_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyName"></a>

```python
company_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `compliance_associated_standards_id`<sup>Required</sup> <a name="compliance_associated_standards_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsId"></a>

```python
compliance_associated_standards_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `compliance_security_control_id`<sup>Required</sup> <a name="compliance_security_control_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlId"></a>

```python
compliance_security_control_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `compliance_security_control_parameters_name`<sup>Required</sup> <a name="compliance_security_control_parameters_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersName"></a>

```python
compliance_security_control_parameters_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `compliance_security_control_parameters_value`<sup>Required</sup> <a name="compliance_security_control_parameters_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValue"></a>

```python
compliance_security_control_parameters_value: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `compliance_status`<sup>Required</sup> <a name="compliance_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatus"></a>

```python
compliance_status: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `confidence`<sup>Required</sup> <a name="confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidence"></a>

```python
confidence: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `created_at`<sup>Required</sup> <a name="created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAt"></a>

```python
created_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `criticality`<sup>Required</sup> <a name="criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticality"></a>

```python
criticality: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `description`<sup>Required</sup> <a name="description" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.description"></a>

```python
description: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `finding_provider_fields_confidence`<sup>Required</sup> <a name="finding_provider_fields_confidence" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidence"></a>

```python
finding_provider_fields_confidence: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `finding_provider_fields_criticality`<sup>Required</sup> <a name="finding_provider_fields_criticality" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticality"></a>

```python
finding_provider_fields_criticality: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `finding_provider_fields_related_findings_id`<sup>Required</sup> <a name="finding_provider_fields_related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsId"></a>

```python
finding_provider_fields_related_findings_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `finding_provider_fields_related_findings_product_arn`<sup>Required</sup> <a name="finding_provider_fields_related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArn"></a>

```python
finding_provider_fields_related_findings_product_arn: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `finding_provider_fields_severity_label`<sup>Required</sup> <a name="finding_provider_fields_severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabel"></a>

```python
finding_provider_fields_severity_label: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `finding_provider_fields_severity_original`<sup>Required</sup> <a name="finding_provider_fields_severity_original" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginal"></a>

```python
finding_provider_fields_severity_original: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `finding_provider_fields_types`<sup>Required</sup> <a name="finding_provider_fields_types" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypes"></a>

```python
finding_provider_fields_types: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `first_observed_at`<sup>Required</sup> <a name="first_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAt"></a>

```python
first_observed_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `generator_id`<sup>Required</sup> <a name="generator_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorId"></a>

```python
generator_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.id"></a>

```python
id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `keyword`<sup>Required</sup> <a name="keyword" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keyword"></a>

```python
keyword: SecurityhubInsightFiltersKeywordList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeywordList">SecurityhubInsightFiltersKeywordList</a>

---

##### `last_observed_at`<sup>Required</sup> <a name="last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAt"></a>

```python
last_observed_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `malware_name`<sup>Required</sup> <a name="malware_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareName"></a>

```python
malware_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malware_path`<sup>Required</sup> <a name="malware_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePath"></a>

```python
malware_path: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malware_state`<sup>Required</sup> <a name="malware_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareState"></a>

```python
malware_state: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `malware_type`<sup>Required</sup> <a name="malware_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareType"></a>

```python
malware_type: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_destination_domain`<sup>Required</sup> <a name="network_destination_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomain"></a>

```python
network_destination_domain: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_destination_ipv4`<sup>Required</sup> <a name="network_destination_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4"></a>

```python
network_destination_ipv4: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `network_destination_ipv6`<sup>Required</sup> <a name="network_destination_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6"></a>

```python
network_destination_ipv6: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `network_destination_port`<sup>Required</sup> <a name="network_destination_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPort"></a>

```python
network_destination_port: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `network_direction`<sup>Required</sup> <a name="network_direction" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirection"></a>

```python
network_direction: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_protocol`<sup>Required</sup> <a name="network_protocol" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocol"></a>

```python
network_protocol: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_source_domain`<sup>Required</sup> <a name="network_source_domain" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomain"></a>

```python
network_source_domain: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_source_ipv4`<sup>Required</sup> <a name="network_source_ipv4" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4"></a>

```python
network_source_ipv4: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `network_source_ipv6`<sup>Required</sup> <a name="network_source_ipv6" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6"></a>

```python
network_source_ipv6: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `network_source_mac`<sup>Required</sup> <a name="network_source_mac" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMac"></a>

```python
network_source_mac: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `network_source_port`<sup>Required</sup> <a name="network_source_port" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePort"></a>

```python
network_source_port: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `note_text`<sup>Required</sup> <a name="note_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteText"></a>

```python
note_text: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `note_updated_at`<sup>Required</sup> <a name="note_updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAt"></a>

```python
note_updated_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `note_updated_by`<sup>Required</sup> <a name="note_updated_by" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedBy"></a>

```python
note_updated_by: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `process_launched_at`<sup>Required</sup> <a name="process_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAt"></a>

```python
process_launched_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `process_name`<sup>Required</sup> <a name="process_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processName"></a>

```python
process_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `process_parent_pid`<sup>Required</sup> <a name="process_parent_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPid"></a>

```python
process_parent_pid: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `process_path`<sup>Required</sup> <a name="process_path" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPath"></a>

```python
process_path: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `process_pid`<sup>Required</sup> <a name="process_pid" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPid"></a>

```python
process_pid: SecurityhubInsightFiltersConfidenceList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidenceList">SecurityhubInsightFiltersConfidenceList</a>

---

##### `process_terminated_at`<sup>Required</sup> <a name="process_terminated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAt"></a>

```python
process_terminated_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `product_arn`<sup>Required</sup> <a name="product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArn"></a>

```python
product_arn: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `product_fields`<sup>Required</sup> <a name="product_fields" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFields"></a>

```python
product_fields: SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `product_name`<sup>Required</sup> <a name="product_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productName"></a>

```python
product_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `recommendation_text`<sup>Required</sup> <a name="recommendation_text" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationText"></a>

```python
recommendation_text: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `record_state`<sup>Required</sup> <a name="record_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordState"></a>

```python
record_state: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `related_findings_id`<sup>Required</sup> <a name="related_findings_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsId"></a>

```python
related_findings_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `related_findings_product_arn`<sup>Required</sup> <a name="related_findings_product_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArn"></a>

```python
related_findings_product_arn: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_iam_instance_profile_arn`<sup>Required</sup> <a name="resource_aws_ec2_instance_iam_instance_profile_arn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArn"></a>

```python
resource_aws_ec2_instance_iam_instance_profile_arn: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_image_id`<sup>Required</sup> <a name="resource_aws_ec2_instance_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageId"></a>

```python
resource_aws_ec2_instance_image_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_ipv4_addresses`<sup>Required</sup> <a name="resource_aws_ec2_instance_ipv4_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4Addresses"></a>

```python
resource_aws_ec2_instance_ipv4_addresses: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `resource_aws_ec2_instance_ipv6_addresses`<sup>Required</sup> <a name="resource_aws_ec2_instance_ipv6_addresses" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6Addresses"></a>

```python
resource_aws_ec2_instance_ipv6_addresses: SecurityhubInsightFiltersNetworkSourceIpv4List
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4List">SecurityhubInsightFiltersNetworkSourceIpv4List</a>

---

##### `resource_aws_ec2_instance_key_name`<sup>Required</sup> <a name="resource_aws_ec2_instance_key_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyName"></a>

```python
resource_aws_ec2_instance_key_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_launched_at`<sup>Required</sup> <a name="resource_aws_ec2_instance_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAt"></a>

```python
resource_aws_ec2_instance_launched_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resource_aws_ec2_instance_subnet_id`<sup>Required</sup> <a name="resource_aws_ec2_instance_subnet_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetId"></a>

```python
resource_aws_ec2_instance_subnet_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_type`<sup>Required</sup> <a name="resource_aws_ec2_instance_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceType"></a>

```python
resource_aws_ec2_instance_type: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_ec2_instance_vpc_id`<sup>Required</sup> <a name="resource_aws_ec2_instance_vpc_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcId"></a>

```python
resource_aws_ec2_instance_vpc_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_iam_access_key_created_at`<sup>Required</sup> <a name="resource_aws_iam_access_key_created_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAt"></a>

```python
resource_aws_iam_access_key_created_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resource_aws_iam_access_key_status`<sup>Required</sup> <a name="resource_aws_iam_access_key_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatus"></a>

```python
resource_aws_iam_access_key_status: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_iam_access_key_user_name`<sup>Required</sup> <a name="resource_aws_iam_access_key_user_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserName"></a>

```python
resource_aws_iam_access_key_user_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_s3_bucket_owner_id`<sup>Required</sup> <a name="resource_aws_s3_bucket_owner_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerId"></a>

```python
resource_aws_s3_bucket_owner_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_aws_s3_bucket_owner_name`<sup>Required</sup> <a name="resource_aws_s3_bucket_owner_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerName"></a>

```python
resource_aws_s3_bucket_owner_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_container_image_id`<sup>Required</sup> <a name="resource_container_image_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageId"></a>

```python
resource_container_image_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_container_image_name`<sup>Required</sup> <a name="resource_container_image_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageName"></a>

```python
resource_container_image_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_container_launched_at`<sup>Required</sup> <a name="resource_container_launched_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAt"></a>

```python
resource_container_launched_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `resource_container_name`<sup>Required</sup> <a name="resource_container_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerName"></a>

```python
resource_container_name: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_details_other`<sup>Required</sup> <a name="resource_details_other" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOther"></a>

```python
resource_details_other: SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resource_id`<sup>Required</sup> <a name="resource_id" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceId"></a>

```python
resource_id: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_partition`<sup>Required</sup> <a name="resource_partition" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartition"></a>

```python
resource_partition: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_region`<sup>Required</sup> <a name="resource_region" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegion"></a>

```python
resource_region: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `resource_tags`<sup>Required</sup> <a name="resource_tags" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTags"></a>

```python
resource_tags: SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `resource_type`<sup>Required</sup> <a name="resource_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceType"></a>

```python
resource_type: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `severity_label`<sup>Required</sup> <a name="severity_label" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabel"></a>

```python
severity_label: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `source_url`<sup>Required</sup> <a name="source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrl"></a>

```python
source_url: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threat_intel_indicator_category`<sup>Required</sup> <a name="threat_intel_indicator_category" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategory"></a>

```python
threat_intel_indicator_category: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threat_intel_indicator_last_observed_at`<sup>Required</sup> <a name="threat_intel_indicator_last_observed_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAt"></a>

```python
threat_intel_indicator_last_observed_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `threat_intel_indicator_source`<sup>Required</sup> <a name="threat_intel_indicator_source" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSource"></a>

```python
threat_intel_indicator_source: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threat_intel_indicator_source_url`<sup>Required</sup> <a name="threat_intel_indicator_source_url" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrl"></a>

```python
threat_intel_indicator_source_url: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threat_intel_indicator_type`<sup>Required</sup> <a name="threat_intel_indicator_type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorType"></a>

```python
threat_intel_indicator_type: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `threat_intel_indicator_value`<sup>Required</sup> <a name="threat_intel_indicator_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValue"></a>

```python
threat_intel_indicator_value: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `title`<sup>Required</sup> <a name="title" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.title"></a>

```python
title: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `type`<sup>Required</sup> <a name="type" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.type"></a>

```python
type: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `updated_at`<sup>Required</sup> <a name="updated_at" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAt"></a>

```python
updated_at: SecurityhubInsightFiltersCreatedAtList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAtList">SecurityhubInsightFiltersCreatedAtList</a>

---

##### `user_defined_values`<sup>Required</sup> <a name="user_defined_values" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValues"></a>

```python
user_defined_values: SecurityhubInsightFiltersResourceTagsList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList">SecurityhubInsightFiltersResourceTagsList</a>

---

##### `verification_state`<sup>Required</sup> <a name="verification_state" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationState"></a>

```python
verification_state: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `workflow_status`<sup>Required</sup> <a name="workflow_status" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatus"></a>

```python
workflow_status: SecurityhubInsightFiltersIdList
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersIdList">SecurityhubInsightFiltersIdList</a>

---

##### `aws_account_id_input`<sup>Optional</sup> <a name="aws_account_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountIdInput"></a>

```python
aws_account_id_input: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountId">SecurityhubInsightFiltersAwsAccountId</a>]

---

##### `aws_account_name_input`<sup>Optional</sup> <a name="aws_account_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.awsAccountNameInput"></a>

```python
aws_account_name_input: IResolvable | typing.List[SecurityhubInsightFiltersAwsAccountName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersAwsAccountName">SecurityhubInsightFiltersAwsAccountName</a>]

---

##### `company_name_input`<sup>Optional</sup> <a name="company_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.companyNameInput"></a>

```python
company_name_input: IResolvable | typing.List[SecurityhubInsightFiltersCompanyName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCompanyName">SecurityhubInsightFiltersCompanyName</a>]

---

##### `compliance_associated_standards_id_input`<sup>Optional</sup> <a name="compliance_associated_standards_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceAssociatedStandardsIdInput"></a>

```python
compliance_associated_standards_id_input: IResolvable | typing.List[SecurityhubInsightFiltersComplianceAssociatedStandardsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceAssociatedStandardsId">SecurityhubInsightFiltersComplianceAssociatedStandardsId</a>]

---

##### `compliance_security_control_id_input`<sup>Optional</sup> <a name="compliance_security_control_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlIdInput"></a>

```python
compliance_security_control_id_input: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlId">SecurityhubInsightFiltersComplianceSecurityControlId</a>]

---

##### `compliance_security_control_parameters_name_input`<sup>Optional</sup> <a name="compliance_security_control_parameters_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersNameInput"></a>

```python
compliance_security_control_parameters_name_input: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersName">SecurityhubInsightFiltersComplianceSecurityControlParametersName</a>]

---

##### `compliance_security_control_parameters_value_input`<sup>Optional</sup> <a name="compliance_security_control_parameters_value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceSecurityControlParametersValueInput"></a>

```python
compliance_security_control_parameters_value_input: IResolvable | typing.List[SecurityhubInsightFiltersComplianceSecurityControlParametersValue]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceSecurityControlParametersValue">SecurityhubInsightFiltersComplianceSecurityControlParametersValue</a>]

---

##### `compliance_status_input`<sup>Optional</sup> <a name="compliance_status_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.complianceStatusInput"></a>

```python
compliance_status_input: IResolvable | typing.List[SecurityhubInsightFiltersComplianceStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersComplianceStatus">SecurityhubInsightFiltersComplianceStatus</a>]

---

##### `confidence_input`<sup>Optional</sup> <a name="confidence_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.confidenceInput"></a>

```python
confidence_input: IResolvable | typing.List[SecurityhubInsightFiltersConfidence]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersConfidence">SecurityhubInsightFiltersConfidence</a>]

---

##### `created_at_input`<sup>Optional</sup> <a name="created_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.createdAtInput"></a>

```python
created_at_input: IResolvable | typing.List[SecurityhubInsightFiltersCreatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCreatedAt">SecurityhubInsightFiltersCreatedAt</a>]

---

##### `criticality_input`<sup>Optional</sup> <a name="criticality_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.criticalityInput"></a>

```python
criticality_input: IResolvable | typing.List[SecurityhubInsightFiltersCriticality]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersCriticality">SecurityhubInsightFiltersCriticality</a>]

---

##### `description_input`<sup>Optional</sup> <a name="description_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.descriptionInput"></a>

```python
description_input: IResolvable | typing.List[SecurityhubInsightFiltersDescription]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersDescription">SecurityhubInsightFiltersDescription</a>]

---

##### `finding_provider_fields_confidence_input`<sup>Optional</sup> <a name="finding_provider_fields_confidence_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsConfidenceInput"></a>

```python
finding_provider_fields_confidence_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsConfidence]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsConfidence">SecurityhubInsightFiltersFindingProviderFieldsConfidence</a>]

---

##### `finding_provider_fields_criticality_input`<sup>Optional</sup> <a name="finding_provider_fields_criticality_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsCriticalityInput"></a>

```python
finding_provider_fields_criticality_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsCriticality]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsCriticality">SecurityhubInsightFiltersFindingProviderFieldsCriticality</a>]

---

##### `finding_provider_fields_related_findings_id_input`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsIdInput"></a>

```python
finding_provider_fields_related_findings_id_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsId</a>]

---

##### `finding_provider_fields_related_findings_product_arn_input`<sup>Optional</sup> <a name="finding_provider_fields_related_findings_product_arn_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsRelatedFindingsProductArnInput"></a>

```python
finding_provider_fields_related_findings_product_arn_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn">SecurityhubInsightFiltersFindingProviderFieldsRelatedFindingsProductArn</a>]

---

##### `finding_provider_fields_severity_label_input`<sup>Optional</sup> <a name="finding_provider_fields_severity_label_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityLabelInput"></a>

```python
finding_provider_fields_severity_label_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel">SecurityhubInsightFiltersFindingProviderFieldsSeverityLabel</a>]

---

##### `finding_provider_fields_severity_original_input`<sup>Optional</sup> <a name="finding_provider_fields_severity_original_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsSeverityOriginalInput"></a>

```python
finding_provider_fields_severity_original_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal">SecurityhubInsightFiltersFindingProviderFieldsSeverityOriginal</a>]

---

##### `finding_provider_fields_types_input`<sup>Optional</sup> <a name="finding_provider_fields_types_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.findingProviderFieldsTypesInput"></a>

```python
finding_provider_fields_types_input: IResolvable | typing.List[SecurityhubInsightFiltersFindingProviderFieldsTypes]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFindingProviderFieldsTypes">SecurityhubInsightFiltersFindingProviderFieldsTypes</a>]

---

##### `first_observed_at_input`<sup>Optional</sup> <a name="first_observed_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.firstObservedAtInput"></a>

```python
first_observed_at_input: IResolvable | typing.List[SecurityhubInsightFiltersFirstObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersFirstObservedAt">SecurityhubInsightFiltersFirstObservedAt</a>]

---

##### `generator_id_input`<sup>Optional</sup> <a name="generator_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.generatorIdInput"></a>

```python
generator_id_input: IResolvable | typing.List[SecurityhubInsightFiltersGeneratorId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersGeneratorId">SecurityhubInsightFiltersGeneratorId</a>]

---

##### `id_input`<sup>Optional</sup> <a name="id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.idInput"></a>

```python
id_input: IResolvable | typing.List[SecurityhubInsightFiltersId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersId">SecurityhubInsightFiltersId</a>]

---

##### `keyword_input`<sup>Optional</sup> <a name="keyword_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.keywordInput"></a>

```python
keyword_input: IResolvable | typing.List[SecurityhubInsightFiltersKeyword]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersKeyword">SecurityhubInsightFiltersKeyword</a>]

---

##### `last_observed_at_input`<sup>Optional</sup> <a name="last_observed_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.lastObservedAtInput"></a>

```python
last_observed_at_input: IResolvable | typing.List[SecurityhubInsightFiltersLastObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersLastObservedAt">SecurityhubInsightFiltersLastObservedAt</a>]

---

##### `malware_name_input`<sup>Optional</sup> <a name="malware_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareNameInput"></a>

```python
malware_name_input: IResolvable | typing.List[SecurityhubInsightFiltersMalwareName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareName">SecurityhubInsightFiltersMalwareName</a>]

---

##### `malware_path_input`<sup>Optional</sup> <a name="malware_path_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwarePathInput"></a>

```python
malware_path_input: IResolvable | typing.List[SecurityhubInsightFiltersMalwarePath]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwarePath">SecurityhubInsightFiltersMalwarePath</a>]

---

##### `malware_state_input`<sup>Optional</sup> <a name="malware_state_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareStateInput"></a>

```python
malware_state_input: IResolvable | typing.List[SecurityhubInsightFiltersMalwareState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareState">SecurityhubInsightFiltersMalwareState</a>]

---

##### `malware_type_input`<sup>Optional</sup> <a name="malware_type_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.malwareTypeInput"></a>

```python
malware_type_input: IResolvable | typing.List[SecurityhubInsightFiltersMalwareType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersMalwareType">SecurityhubInsightFiltersMalwareType</a>]

---

##### `network_destination_domain_input`<sup>Optional</sup> <a name="network_destination_domain_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationDomainInput"></a>

```python
network_destination_domain_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationDomain]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationDomain">SecurityhubInsightFiltersNetworkDestinationDomain</a>]

---

##### `network_destination_ipv4_input`<sup>Optional</sup> <a name="network_destination_ipv4_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv4Input"></a>

```python
network_destination_ipv4_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv4]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv4">SecurityhubInsightFiltersNetworkDestinationIpv4</a>]

---

##### `network_destination_ipv6_input`<sup>Optional</sup> <a name="network_destination_ipv6_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationIpv6Input"></a>

```python
network_destination_ipv6_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationIpv6]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationIpv6">SecurityhubInsightFiltersNetworkDestinationIpv6</a>]

---

##### `network_destination_port_input`<sup>Optional</sup> <a name="network_destination_port_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDestinationPortInput"></a>

```python
network_destination_port_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDestinationPort]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDestinationPort">SecurityhubInsightFiltersNetworkDestinationPort</a>]

---

##### `network_direction_input`<sup>Optional</sup> <a name="network_direction_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkDirectionInput"></a>

```python
network_direction_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkDirection]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkDirection">SecurityhubInsightFiltersNetworkDirection</a>]

---

##### `network_protocol_input`<sup>Optional</sup> <a name="network_protocol_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkProtocolInput"></a>

```python
network_protocol_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkProtocol]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkProtocol">SecurityhubInsightFiltersNetworkProtocol</a>]

---

##### `network_source_domain_input`<sup>Optional</sup> <a name="network_source_domain_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceDomainInput"></a>

```python
network_source_domain_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceDomain]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceDomain">SecurityhubInsightFiltersNetworkSourceDomain</a>]

---

##### `network_source_ipv4_input`<sup>Optional</sup> <a name="network_source_ipv4_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv4Input"></a>

```python
network_source_ipv4_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv4]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv4">SecurityhubInsightFiltersNetworkSourceIpv4</a>]

---

##### `network_source_ipv6_input`<sup>Optional</sup> <a name="network_source_ipv6_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceIpv6Input"></a>

```python
network_source_ipv6_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceIpv6]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceIpv6">SecurityhubInsightFiltersNetworkSourceIpv6</a>]

---

##### `network_source_mac_input`<sup>Optional</sup> <a name="network_source_mac_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourceMacInput"></a>

```python
network_source_mac_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourceMac]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourceMac">SecurityhubInsightFiltersNetworkSourceMac</a>]

---

##### `network_source_port_input`<sup>Optional</sup> <a name="network_source_port_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.networkSourcePortInput"></a>

```python
network_source_port_input: IResolvable | typing.List[SecurityhubInsightFiltersNetworkSourcePort]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNetworkSourcePort">SecurityhubInsightFiltersNetworkSourcePort</a>]

---

##### `note_text_input`<sup>Optional</sup> <a name="note_text_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteTextInput"></a>

```python
note_text_input: IResolvable | typing.List[SecurityhubInsightFiltersNoteText]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteText">SecurityhubInsightFiltersNoteText</a>]

---

##### `note_updated_at_input`<sup>Optional</sup> <a name="note_updated_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedAtInput"></a>

```python
note_updated_at_input: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedAt">SecurityhubInsightFiltersNoteUpdatedAt</a>]

---

##### `note_updated_by_input`<sup>Optional</sup> <a name="note_updated_by_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.noteUpdatedByInput"></a>

```python
note_updated_by_input: IResolvable | typing.List[SecurityhubInsightFiltersNoteUpdatedBy]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersNoteUpdatedBy">SecurityhubInsightFiltersNoteUpdatedBy</a>]

---

##### `process_launched_at_input`<sup>Optional</sup> <a name="process_launched_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processLaunchedAtInput"></a>

```python
process_launched_at_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessLaunchedAt">SecurityhubInsightFiltersProcessLaunchedAt</a>]

---

##### `process_name_input`<sup>Optional</sup> <a name="process_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processNameInput"></a>

```python
process_name_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessName">SecurityhubInsightFiltersProcessName</a>]

---

##### `process_parent_pid_input`<sup>Optional</sup> <a name="process_parent_pid_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processParentPidInput"></a>

```python
process_parent_pid_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessParentPid]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessParentPid">SecurityhubInsightFiltersProcessParentPid</a>]

---

##### `process_path_input`<sup>Optional</sup> <a name="process_path_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPathInput"></a>

```python
process_path_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessPath]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPath">SecurityhubInsightFiltersProcessPath</a>]

---

##### `process_pid_input`<sup>Optional</sup> <a name="process_pid_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processPidInput"></a>

```python
process_pid_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessPid]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessPid">SecurityhubInsightFiltersProcessPid</a>]

---

##### `process_terminated_at_input`<sup>Optional</sup> <a name="process_terminated_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.processTerminatedAtInput"></a>

```python
process_terminated_at_input: IResolvable | typing.List[SecurityhubInsightFiltersProcessTerminatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProcessTerminatedAt">SecurityhubInsightFiltersProcessTerminatedAt</a>]

---

##### `product_arn_input`<sup>Optional</sup> <a name="product_arn_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productArnInput"></a>

```python
product_arn_input: IResolvable | typing.List[SecurityhubInsightFiltersProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductArn">SecurityhubInsightFiltersProductArn</a>]

---

##### `product_fields_input`<sup>Optional</sup> <a name="product_fields_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productFieldsInput"></a>

```python
product_fields_input: IResolvable | typing.List[SecurityhubInsightFiltersProductFields]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductFields">SecurityhubInsightFiltersProductFields</a>]

---

##### `product_name_input`<sup>Optional</sup> <a name="product_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.productNameInput"></a>

```python
product_name_input: IResolvable | typing.List[SecurityhubInsightFiltersProductName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersProductName">SecurityhubInsightFiltersProductName</a>]

---

##### `recommendation_text_input`<sup>Optional</sup> <a name="recommendation_text_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recommendationTextInput"></a>

```python
recommendation_text_input: IResolvable | typing.List[SecurityhubInsightFiltersRecommendationText]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecommendationText">SecurityhubInsightFiltersRecommendationText</a>]

---

##### `record_state_input`<sup>Optional</sup> <a name="record_state_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.recordStateInput"></a>

```python
record_state_input: IResolvable | typing.List[SecurityhubInsightFiltersRecordState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRecordState">SecurityhubInsightFiltersRecordState</a>]

---

##### `related_findings_id_input`<sup>Optional</sup> <a name="related_findings_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsIdInput"></a>

```python
related_findings_id_input: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsId">SecurityhubInsightFiltersRelatedFindingsId</a>]

---

##### `related_findings_product_arn_input`<sup>Optional</sup> <a name="related_findings_product_arn_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.relatedFindingsProductArnInput"></a>

```python
related_findings_product_arn_input: IResolvable | typing.List[SecurityhubInsightFiltersRelatedFindingsProductArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersRelatedFindingsProductArn">SecurityhubInsightFiltersRelatedFindingsProductArn</a>]

---

##### `resource_aws_ec2_instance_iam_instance_profile_arn_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_iam_instance_profile_arn_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIamInstanceProfileArnInput"></a>

```python
resource_aws_ec2_instance_iam_instance_profile_arn_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn">SecurityhubInsightFiltersResourceAwsEc2InstanceIamInstanceProfileArn</a>]

---

##### `resource_aws_ec2_instance_image_id_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_image_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceImageIdInput"></a>

```python
resource_aws_ec2_instance_image_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceImageId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceImageId">SecurityhubInsightFiltersResourceAwsEc2InstanceImageId</a>]

---

##### `resource_aws_ec2_instance_ipv4_addresses_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv4_addresses_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv4AddressesInput"></a>

```python
resource_aws_ec2_instance_ipv4_addresses_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv4Addresses</a>]

---

##### `resource_aws_ec2_instance_ipv6_addresses_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_ipv6_addresses_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceIpv6AddressesInput"></a>

```python
resource_aws_ec2_instance_ipv6_addresses_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses">SecurityhubInsightFiltersResourceAwsEc2InstanceIpv6Addresses</a>]

---

##### `resource_aws_ec2_instance_key_name_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_key_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceKeyNameInput"></a>

```python
resource_aws_ec2_instance_key_name_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName">SecurityhubInsightFiltersResourceAwsEc2InstanceKeyName</a>]

---

##### `resource_aws_ec2_instance_launched_at_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_launched_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceLaunchedAtInput"></a>

```python
resource_aws_ec2_instance_launched_at_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt">SecurityhubInsightFiltersResourceAwsEc2InstanceLaunchedAt</a>]

---

##### `resource_aws_ec2_instance_subnet_id_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_subnet_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceSubnetIdInput"></a>

```python
resource_aws_ec2_instance_subnet_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId">SecurityhubInsightFiltersResourceAwsEc2InstanceSubnetId</a>]

---

##### `resource_aws_ec2_instance_type_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_type_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceTypeInput"></a>

```python
resource_aws_ec2_instance_type_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceType">SecurityhubInsightFiltersResourceAwsEc2InstanceType</a>]

---

##### `resource_aws_ec2_instance_vpc_id_input`<sup>Optional</sup> <a name="resource_aws_ec2_instance_vpc_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsEc2InstanceVpcIdInput"></a>

```python
resource_aws_ec2_instance_vpc_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId">SecurityhubInsightFiltersResourceAwsEc2InstanceVpcId</a>]

---

##### `resource_aws_iam_access_key_created_at_input`<sup>Optional</sup> <a name="resource_aws_iam_access_key_created_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyCreatedAtInput"></a>

```python
resource_aws_iam_access_key_created_at_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt">SecurityhubInsightFiltersResourceAwsIamAccessKeyCreatedAt</a>]

---

##### `resource_aws_iam_access_key_status_input`<sup>Optional</sup> <a name="resource_aws_iam_access_key_status_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyStatusInput"></a>

```python
resource_aws_iam_access_key_status_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus">SecurityhubInsightFiltersResourceAwsIamAccessKeyStatus</a>]

---

##### `resource_aws_iam_access_key_user_name_input`<sup>Optional</sup> <a name="resource_aws_iam_access_key_user_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsIamAccessKeyUserNameInput"></a>

```python
resource_aws_iam_access_key_user_name_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName">SecurityhubInsightFiltersResourceAwsIamAccessKeyUserName</a>]

---

##### `resource_aws_s3_bucket_owner_id_input`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerIdInput"></a>

```python
resource_aws_s3_bucket_owner_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerId">SecurityhubInsightFiltersResourceAwsS3BucketOwnerId</a>]

---

##### `resource_aws_s3_bucket_owner_name_input`<sup>Optional</sup> <a name="resource_aws_s3_bucket_owner_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceAwsS3BucketOwnerNameInput"></a>

```python
resource_aws_s3_bucket_owner_name_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceAwsS3BucketOwnerName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceAwsS3BucketOwnerName">SecurityhubInsightFiltersResourceAwsS3BucketOwnerName</a>]

---

##### `resource_container_image_id_input`<sup>Optional</sup> <a name="resource_container_image_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageIdInput"></a>

```python
resource_container_image_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageId">SecurityhubInsightFiltersResourceContainerImageId</a>]

---

##### `resource_container_image_name_input`<sup>Optional</sup> <a name="resource_container_image_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerImageNameInput"></a>

```python
resource_container_image_name_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerImageName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerImageName">SecurityhubInsightFiltersResourceContainerImageName</a>]

---

##### `resource_container_launched_at_input`<sup>Optional</sup> <a name="resource_container_launched_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerLaunchedAtInput"></a>

```python
resource_container_launched_at_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerLaunchedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerLaunchedAt">SecurityhubInsightFiltersResourceContainerLaunchedAt</a>]

---

##### `resource_container_name_input`<sup>Optional</sup> <a name="resource_container_name_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceContainerNameInput"></a>

```python
resource_container_name_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceContainerName]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceContainerName">SecurityhubInsightFiltersResourceContainerName</a>]

---

##### `resource_details_other_input`<sup>Optional</sup> <a name="resource_details_other_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceDetailsOtherInput"></a>

```python
resource_details_other_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceDetailsOther]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceDetailsOther">SecurityhubInsightFiltersResourceDetailsOther</a>]

---

##### `resource_id_input`<sup>Optional</sup> <a name="resource_id_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceIdInput"></a>

```python
resource_id_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceId]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceId">SecurityhubInsightFiltersResourceId</a>]

---

##### `resource_partition_input`<sup>Optional</sup> <a name="resource_partition_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourcePartitionInput"></a>

```python
resource_partition_input: IResolvable | typing.List[SecurityhubInsightFiltersResourcePartition]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourcePartition">SecurityhubInsightFiltersResourcePartition</a>]

---

##### `resource_region_input`<sup>Optional</sup> <a name="resource_region_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceRegionInput"></a>

```python
resource_region_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceRegion]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceRegion">SecurityhubInsightFiltersResourceRegion</a>]

---

##### `resource_tags_input`<sup>Optional</sup> <a name="resource_tags_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTagsInput"></a>

```python
resource_tags_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]

---

##### `resource_type_input`<sup>Optional</sup> <a name="resource_type_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.resourceTypeInput"></a>

```python
resource_type_input: IResolvable | typing.List[SecurityhubInsightFiltersResourceType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceType">SecurityhubInsightFiltersResourceType</a>]

---

##### `severity_label_input`<sup>Optional</sup> <a name="severity_label_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.severityLabelInput"></a>

```python
severity_label_input: IResolvable | typing.List[SecurityhubInsightFiltersSeverityLabel]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSeverityLabel">SecurityhubInsightFiltersSeverityLabel</a>]

---

##### `source_url_input`<sup>Optional</sup> <a name="source_url_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.sourceUrlInput"></a>

```python
source_url_input: IResolvable | typing.List[SecurityhubInsightFiltersSourceUrl]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersSourceUrl">SecurityhubInsightFiltersSourceUrl</a>]

---

##### `threat_intel_indicator_category_input`<sup>Optional</sup> <a name="threat_intel_indicator_category_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorCategoryInput"></a>

```python
threat_intel_indicator_category_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorCategory]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorCategory">SecurityhubInsightFiltersThreatIntelIndicatorCategory</a>]

---

##### `threat_intel_indicator_last_observed_at_input`<sup>Optional</sup> <a name="threat_intel_indicator_last_observed_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorLastObservedAtInput"></a>

```python
threat_intel_indicator_last_observed_at_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt">SecurityhubInsightFiltersThreatIntelIndicatorLastObservedAt</a>]

---

##### `threat_intel_indicator_source_input`<sup>Optional</sup> <a name="threat_intel_indicator_source_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceInput"></a>

```python
threat_intel_indicator_source_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSource]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSource">SecurityhubInsightFiltersThreatIntelIndicatorSource</a>]

---

##### `threat_intel_indicator_source_url_input`<sup>Optional</sup> <a name="threat_intel_indicator_source_url_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorSourceUrlInput"></a>

```python
threat_intel_indicator_source_url_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl">SecurityhubInsightFiltersThreatIntelIndicatorSourceUrl</a>]

---

##### `threat_intel_indicator_type_input`<sup>Optional</sup> <a name="threat_intel_indicator_type_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorTypeInput"></a>

```python
threat_intel_indicator_type_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorType">SecurityhubInsightFiltersThreatIntelIndicatorType</a>]

---

##### `threat_intel_indicator_value_input`<sup>Optional</sup> <a name="threat_intel_indicator_value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.threatIntelIndicatorValueInput"></a>

```python
threat_intel_indicator_value_input: IResolvable | typing.List[SecurityhubInsightFiltersThreatIntelIndicatorValue]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersThreatIntelIndicatorValue">SecurityhubInsightFiltersThreatIntelIndicatorValue</a>]

---

##### `title_input`<sup>Optional</sup> <a name="title_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.titleInput"></a>

```python
title_input: IResolvable | typing.List[SecurityhubInsightFiltersTitle]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersTitle">SecurityhubInsightFiltersTitle</a>]

---

##### `type_input`<sup>Optional</sup> <a name="type_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.typeInput"></a>

```python
type_input: IResolvable | typing.List[SecurityhubInsightFiltersType]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersType">SecurityhubInsightFiltersType</a>]

---

##### `updated_at_input`<sup>Optional</sup> <a name="updated_at_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.updatedAtInput"></a>

```python
updated_at_input: IResolvable | typing.List[SecurityhubInsightFiltersUpdatedAt]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUpdatedAt">SecurityhubInsightFiltersUpdatedAt</a>]

---

##### `user_defined_values_input`<sup>Optional</sup> <a name="user_defined_values_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.userDefinedValuesInput"></a>

```python
user_defined_values_input: IResolvable | typing.List[SecurityhubInsightFiltersUserDefinedValues]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersUserDefinedValues">SecurityhubInsightFiltersUserDefinedValues</a>]

---

##### `verification_state_input`<sup>Optional</sup> <a name="verification_state_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.verificationStateInput"></a>

```python
verification_state_input: IResolvable | typing.List[SecurityhubInsightFiltersVerificationState]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersVerificationState">SecurityhubInsightFiltersVerificationState</a>]

---

##### `workflow_status_input`<sup>Optional</sup> <a name="workflow_status_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.workflowStatusInput"></a>

```python
workflow_status_input: IResolvable | typing.List[SecurityhubInsightFiltersWorkflowStatus]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersWorkflowStatus">SecurityhubInsightFiltersWorkflowStatus</a>]

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersOutputReference.property.internalValue"></a>

```python
internal_value: SecurityhubInsightFilters
```

- *Type:* <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFilters">SecurityhubInsightFilters</a>

---


### SecurityhubInsightFiltersResourceTagsList <a name="SecurityhubInsightFiltersResourceTagsList" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList"></a>

- *Implements:* cdktn.ITerraformAddressable, cdktn.IResolvable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceTagsList(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  wraps_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet">wraps_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `wraps_set`<sup>Required</sup> <a name="wraps_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.Initializer.parameter.wrapsSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey">all_with_map_key</a></code> | Creating an iterator for this complex list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString">to_string</a></code> | Return a string representation of this resolvable object. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get">get</a></code> | *No description.* |

---

##### `all_with_map_key` <a name="all_with_map_key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey"></a>

```python
def all_with_map_key(
  map_key_attribute_name: str
) -> DynamicListTerraformIterator
```

Creating an iterator for this complex list.

The list will be converted into a map with the mapKeyAttributeName as the key.

###### `map_key_attribute_name`<sup>Required</sup> <a name="map_key_attribute_name" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.allWithMapKey.parameter.mapKeyAttributeName"></a>

- *Type:* str

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.

##### `get` <a name="get" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get"></a>

```python
def get(
  index: typing.Union[int, float]
) -> SecurityhubInsightFiltersResourceTagsOutputReference
```

###### `index`<sup>Required</sup> <a name="index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.get.parameter.index"></a>

- *Type:* typing.Union[int, float]

the index of the item to return.

---


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]</code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsList.property.internalValue"></a>

```python
internal_value: IResolvable | typing.List[SecurityhubInsightFiltersResourceTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>]

---


### SecurityhubInsightFiltersResourceTagsOutputReference <a name="SecurityhubInsightFiltersResourceTagsOutputReference" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference"></a>

- *Implements:* cdktn.IInterpolatingParent, cdktn.IResolvable, cdktn.ITerraformAddressable

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer"></a>

```python
from cdktn_provider_aws import securityhub_insight

securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference(
  terraform_resource: IInterpolatingParent,
  terraform_attribute: str,
  complex_object_index: typing.Union[int, float],
  complex_object_is_from_set: bool
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource">terraform_resource</a></code> | <code>cdktn.IInterpolatingParent</code> | The parent resource. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute">terraform_attribute</a></code> | <code>str</code> | The attribute on the parent resource this class is referencing. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex">complex_object_index</a></code> | <code>typing.Union[int, float]</code> | the index of this item in the list. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet">complex_object_is_from_set</a></code> | <code>bool</code> | whether the list is wrapping a set (will add tolist() to be able to access an item via an index). |

---

##### `terraform_resource`<sup>Required</sup> <a name="terraform_resource" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformResource"></a>

- *Type:* cdktn.IInterpolatingParent

The parent resource.

---

##### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.terraformAttribute"></a>

- *Type:* str

The attribute on the parent resource this class is referencing.

---

##### `complex_object_index`<sup>Required</sup> <a name="complex_object_index" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIndex"></a>

- *Type:* typing.Union[int, float]

the index of this item in the list.

---

##### `complex_object_is_from_set`<sup>Required</sup> <a name="complex_object_is_from_set" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.Initializer.parameter.complexObjectIsFromSet"></a>

- *Type:* bool

whether the list is wrapping a set (will add tolist() to be able to access an item via an index).

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn">compute_fqn</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute">get_any_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute">get_boolean_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute">get_boolean_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute">get_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute">get_number_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute">get_number_list_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute">get_number_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute">get_string_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute">get_string_map_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute">interpolation_for_attribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve">resolve</a></code> | Produce the Token's value at resolution time. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString">to_string</a></code> | Return a string representation of this resolvable object. |

---

##### `compute_fqn` <a name="compute_fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.computeFqn"></a>

```python
def compute_fqn() -> str
```

##### `get_any_map_attribute` <a name="get_any_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute"></a>

```python
def get_any_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Any]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_attribute` <a name="get_boolean_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute"></a>

```python
def get_boolean_attribute(
  terraform_attribute: str
) -> IResolvable
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_boolean_map_attribute` <a name="get_boolean_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute"></a>

```python
def get_boolean_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[bool]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_list_attribute` <a name="get_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute"></a>

```python
def get_list_attribute(
  terraform_attribute: str
) -> typing.List[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_attribute` <a name="get_number_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute"></a>

```python
def get_number_attribute(
  terraform_attribute: str
) -> typing.Union[int, float]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_list_attribute` <a name="get_number_list_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute"></a>

```python
def get_number_list_attribute(
  terraform_attribute: str
) -> typing.List[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_number_map_attribute` <a name="get_number_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute"></a>

```python
def get_number_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[typing.Union[int, float]]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_attribute` <a name="get_string_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute"></a>

```python
def get_string_attribute(
  terraform_attribute: str
) -> str
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `get_string_map_attribute` <a name="get_string_map_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute"></a>

```python
def get_string_map_attribute(
  terraform_attribute: str
) -> typing.Mapping[str]
```

###### `terraform_attribute`<sup>Required</sup> <a name="terraform_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* str

---

##### `interpolation_for_attribute` <a name="interpolation_for_attribute" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute"></a>

```python
def interpolation_for_attribute(
  property: str
) -> IResolvable
```

###### `property`<sup>Required</sup> <a name="property" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.interpolationForAttribute.parameter.property"></a>

- *Type:* str

---

##### `resolve` <a name="resolve" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve"></a>

```python
def resolve(
  _context: IResolveContext
) -> typing.Any
```

Produce the Token's value at resolution time.

###### `_context`<sup>Required</sup> <a name="_context" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.resolve.parameter._context"></a>

- *Type:* cdktn.IResolveContext

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.toString"></a>

```python
def to_string() -> str
```

Return a string representation of this resolvable object.

Returns a reversible string representation.


#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack">creation_stack</a></code> | <code>typing.List[str]</code> | The creation stack of this resolvable which will be appended to errors thrown during resolution. |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput">comparison_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput">key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput">value_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison">comparison</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key">key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value">value</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue">internal_value</a></code> | <code>cdktn.IResolvable \| <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a></code> | *No description.* |

---

##### `creation_stack`<sup>Required</sup> <a name="creation_stack" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.creationStack"></a>

```python
creation_stack: typing.List[str]
```

- *Type:* typing.List[str]

The creation stack of this resolvable which will be appended to errors thrown during resolution.

If this returns an empty array the stack will not be attached.

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `comparison_input`<sup>Optional</sup> <a name="comparison_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparisonInput"></a>

```python
comparison_input: str
```

- *Type:* str

---

##### `key_input`<sup>Optional</sup> <a name="key_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.keyInput"></a>

```python
key_input: str
```

- *Type:* str

---

##### `value_input`<sup>Optional</sup> <a name="value_input" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.valueInput"></a>

```python
value_input: str
```

- *Type:* str

---

##### `comparison`<sup>Required</sup> <a name="comparison" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.comparison"></a>

```python
comparison: str
```

- *Type:* str

---

##### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.key"></a>

```python
key: str
```

- *Type:* str

---

##### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.value"></a>

```python
value: str
```

- *Type:* str

---

##### `internal_value`<sup>Optional</sup> <a name="internal_value" id="@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTagsOutputReference.property.internalValue"></a>

```python
internal_value: IResolvable | SecurityhubInsightFiltersResourceTags
```

- *Type:* cdktn.IResolvable | <a href="#@cdktn/provider-aws.securityhubInsight.SecurityhubInsightFiltersResourceTags">SecurityhubInsightFiltersResourceTags</a>

---



